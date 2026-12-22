set -euo pipefail

: "${BUILD_NUMBER:?BUILD_NUMBER is required}"
: "${DOCKER_HUB:?DOCKER_HUB is required}"
: "${DOCKER_HUB_PASS:?DOCKER_HUB_PASS is required}"

DOCKER_USER="$(printf '%s' "${DOCKER_HUB}" | tr '[:upper:]' '[:lower:]')"
REPO_NAME="front_page_project"
IMAGE="${DOCKER_USER}/${REPO_NAME}"
TAG="${BUILD_NUMBER}"

K8S_REL_DIR="k8s"
NAMESPACE="devops-class"

SSH_OPTS=(-o BatchMode=yes -o StrictHostKeyChecking=accept-new)
SSH_TARGET="csp@localhost"
WIN_DEPLOY_ROOT='C:/Users/csp/jenkins-deploy'
WSL_K8S_PATH="/mnt/c/Users/csp/jenkins-deploy/k8s"

cleanup() {
  docker logout >/dev/null 2>&1 || true
}
trap cleanup EXIT

echo "========== STAGE 1: DOCKER BUILD =========="
docker build -t "${IMAGE}:${TAG}" -t "${IMAGE}:latest" .

echo "========== STAGE 2 & 3: DOCKER HUB PUSH =========="
printf '%s' "$DOCKER_HUB_PASS" | docker login -u "$DOCKER_HUB" --password-stdin
docker push "${IMAGE}:${TAG}"
docker push "${IMAGE}:latest"

echo "========== STAGE 4: COPY K8S MANIFESTS =========="
if [ ! -d "$K8S_REL_DIR" ]; then
  echo "ERROR: Manifest directory not found: $K8S_REL_DIR" >&2
  exit 1
fi

ssh "${SSH_OPTS[@]}" "$SSH_TARGET" \
  "powershell.exe -NoProfile -NonInteractive -Command \"
    \$ErrorActionPreference = 'Stop';
    New-Item -ItemType Directory -Force -Path '${WIN_DEPLOY_ROOT}' | Out-Null
  \""

scp -r "${SSH_OPTS[@]}" "$K8S_REL_DIR" "${SSH_TARGET}:${WIN_DEPLOY_ROOT}/"

echo "========== STAGE 5: KUBE DEPLOY & VERIFY =========="
ssh "${SSH_OPTS[@]}" "$SSH_TARGET" \
  "powershell.exe -NoProfile -NonInteractive -Command \"
    \$ErrorActionPreference = 'Stop';
    kubectl.exe config current-context;
    kubectl.exe get nodes;
    kubectl.exe create namespace ${NAMESPACE} --dry-run=client -o yaml | kubectl.exe apply -f -;
    wsl.exe -d Ubuntu -- kubectl apply -f ${WSL_K8S_PATH} -n ${NAMESPACE};
    kubectl.exe get deployments,pods,services -n ${NAMESPACE}
  \""

echo "========== DEPLOYMENT COMPLETED =========="
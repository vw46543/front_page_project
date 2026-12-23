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

echo "=== 4. DEPLOY & VERIFY KUBERNETES ==="
if [ -f "/c/Users/csp/.kube/config" ]; then
  export KUBECONFIG="/c/Users/csp/.kube/config"
elif [ -f "${HOME}/.kube/config" ]; then
  export KUBECONFIG="${HOME}/.kube/config"
fi

kubectl config use-context docker-desktop
kubectl get ns "${NAMESPACE}" >/dev/null 2>&1 || kubectl create ns "${NAMESPACE}"
kubectl apply -n "${NAMESPACE}" -f ./k8s/

DEPLOY_NAME="$(kubectl get deploy -n "${NAMESPACE}" -o jsonpath='{.items[0].metadata.name}')"
CONTAINER_NAME="$(kubectl get deploy -n "${NAMESPACE}" "${DEPLOY_NAME}" -o jsonpath='{.spec.template.spec.containers[0].name}')"
kubectl set image -n "${NAMESPACE}" "deployment/${DEPLOY_NAME}" "${CONTAINER_NAME}=${IMAGE}:${TAG}"

kubectl rollout status -n "${NAMESPACE}" "deployment/${DEPLOY_NAME}" --timeout=120s
kubectl get pods,svc -n "${NAMESPACE}" -o wide
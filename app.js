const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    const podName = os.hostname();
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My First Project in DevOps</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      background: linear-gradient(135deg, #0b1120 0%, #172554 50%, #0f172a 100%);
      color: #f8fafc;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .card {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(56, 189, 248, 0.25);
      border-radius: 20px;
      max-width: 760px;
      width: 100%;
      padding: 40px 36px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(12px);
      text-align: center;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(34, 197, 94, 0.15);
      border: 1px solid rgba(34, 197, 94, 0.4);
      color: #4ade80;
      font-size: 0.85rem;
      font-weight: 600;
      padding: 6px 14px;
      border-radius: 999px;
      margin-bottom: 20px;
    }
    .dot {
      width: 8px;
      height: 8px;
      background: #4ade80;
      border-radius: 50%;
      animation: pulse 1.8s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.3); }
    }
    .k8s-icon {
      width: 68px;
      height: 68px;
      margin: 0 auto 18px;
      display: block;
    }
    h1 {
      font-size: 2.2rem;
      font-weight: 700;
      background: linear-gradient(90deg, #38bdf8, #818cf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 10px;
    }
    h2 {
      font-size: 1.25rem;
      font-weight: 500;
      color: #cbd5e1;
      margin-bottom: 12px;
    }
    .subtitle {
      color: #94a3b8;
      font-size: 1rem;
      margin-bottom: 30px;
    }
    .flow {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 30px;
    }
    .step {
      background: rgba(30, 41, 59, 0.9);
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 12px;
      padding: 12px 16px;
      min-width: 120px;
    }
    .step-title {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #38bdf8;
      margin-bottom: 4px;
    }
    .step-val {
      font-size: 0.92rem;
      font-weight: 600;
      color: #f1f5f9;
    }
    .arrow {
      color: #38bdf8;
      font-weight: 700;
      font-size: 1.1rem;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 14px;
      margin-bottom: 28px;
      text-align: left;
    }
    .info-box {
      background: rgba(30, 41, 59, 0.65);
      border: 1px solid rgba(148, 163, 184, 0.15);
      border-radius: 12px;
      padding: 14px 16px;
    }
    .info-label {
      font-size: 0.75rem;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 4px;
    }
    .info-value {
      font-size: 0.95rem;
      font-weight: 600;
      color: #e2e8f0;
      word-break: break-all;
    }
    .footer-link {
      display: inline-block;
      color: #38bdf8;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      padding: 8px 18px;
      border: 1px solid rgba(56, 189, 248, 0.35);
      border-radius: 10px;
      transition: background 0.2s;
    }
    .footer-link:hover {
      background: rgba(56, 189, 248, 0.12);
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge"><span class="dot"></span> Kubernetes Pod Active</div>
    <svg class="k8s-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,6 88,26 95,67 68,94 32,94 5,67 12,26" fill="#326CE5" fill-opacity="0.2" stroke="#38bdf8" stroke-width="4"/>
      <circle cx="50" cy="52" r="14" stroke="#38bdf8" stroke-width="4"/>
      <line x1="50" y1="18" x2="50" y2="38" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <line x1="50" y1="66" x2="50" y2="82" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <line x1="21" y1="36" x2="37" y2="45" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <line x1="63" y1="59" x2="79" y2="68" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <line x1="79" y1="36" x2="63" y2="45" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
      <line x1="37" y1="59" x2="21" y2="68" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
    </svg>
    <h1>My First Project in DevOps</h1>
    <h2>My first Kubernetes application</h2>
    <p class="subtitle">Successfully running inside a Kubernetes cluster.</p>

    <div class="flow">
      <div class="step">
        <div class="step-title">Step 1</div>
        <div class="step-val">Node.js App</div>
      </div>
      <span class="arrow">&rarr;</span>
      <div class="step">
        <div class="step-title">Step 2</div>
        <div class="step-val">Container Image</div>
      </div>
      <span class="arrow">&rarr;</span>
      <div class="step">
        <div class="step-title">Step 3</div>
        <div class="step-val">K8s Deployment</div>
      </div>
      <span class="arrow">&rarr;</span>
      <div class="step">
        <div class="step-title">Step 4</div>
        <div class="step-val">K8s Service</div>
      </div>
    </div>

    <div class="grid">
      <div class="info-box">
        <div class="info-label">Orchestrator</div>
        <div class="info-value">Kubernetes (K8s)</div>
      </div>
      <div class="info-box">
        <div class="info-label">Pod Hostname</div>
        <div class="info-value">${podName}</div>
      </div>
      <div class="info-box">
        <div class="info-label">Runtime Port</div>
        <div class="info-value">Port ${PORT}</div>
      </div>
    </div>

    <a class="footer-link" href="/about">About This App</a>
  </div>
</body>
</html>`);
});

app.get("/about", (req, res) => {
    res.send("This is my Kubernetes demo application.");
});

app.listen(PORT, () => {
    console.log(`Application running on port ${PORT}`);
});

SentinelProbe AI

🚀 SentinelProbe AI is an AI-assisted, OWASP-aligned web application security tester.
It runs only with proof of authorization, automatically explores routes, crafts safe test payloads, verifies exploitability in a sandbox, and produces a prioritized fix plan + safety score.

🔒 Problem Statement

Web applications are increasingly vulnerable to attacks, and manual penetration testing is:

Time-consuming

Expensive

Requires deep expertise

Hackathon teams and developers need a fast, safe, and intelligent way to test their apps against the OWASP Top 10 vulnerabilities — without risking production systems.

💡 Our Solution

SentinelProbe AI automates security testing while keeping safety, compliance, and clarity in focus.

✅ Proof-of-authorization only (no rogue scans)

✅ Automatic route exploration

✅ AI-crafted safe test payloads

✅ Exploit verification in a sandbox

✅ OWASP Top 10 coverage

✅ Actionable fix plan with code-level guidance

✅ Compliance-ready evidence & safety score

⚙️ Features

CLI Usage

sentinelprobe --target https://app.local --scope scope.yml


Outputs →

📄 report.pdf — Human-readable security report

📂 evidence.json — Technical evidence of findings

🛠️ fixes.md — Prioritized fix plan

Dashboard

📊 Safety Score trend

🔍 Top risks overview

🗺️ Route map

🔧 One-click “Apply Fix Plan” PR

🛠️ Tech Stack

Frontend: Next.js / TailwindCSS (Dark theme)

Backend: Node.js / Express

Security Engine: Python, OWASP ZAP API, AI models for payload crafting

Database: MongoDB

Deployment: GitHub Pages / Vercel

🚀 How to Run Locally

Clone the repository

git clone https://github.com/Dhruv316/Sentinel-Probe-AI.git
cd Sentinel-Probe-AI


Install dependencies

npm install


Run the development server

npm run dev


Open in browser:

http://localhost:3000

🎯 Future Scope

Add multi-language fix suggestions (Python, Java, Node.js, etc.)

Integrate with CI/CD pipelines for automated security gates

Support cloud compliance checks (SOC2, ISO, GDPR)

AI-powered attack replay & learning mode

👨‍💻 Team

Team Mumbai Mafia

Himesh Pal – Team Lead
Dhruv Rane – Member
Aryan Singh – Member
Chetan Yadav – Member

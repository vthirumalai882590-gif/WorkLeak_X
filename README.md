# WorkFlowLeak EX

**Autonomous Employee Experience Intelligence & Action Platform**  
*Built for The Great Agent Hackathon — Track 1: Customer & Employee Experience*

---

## 1. Product Overview

Organizations operate through fragmented, siloed tools—**Freshservice, Freshdesk, Jira, GitHub, Slack, and Google Calendar**. When processes stall, employees suffer in silence, losing productive hours to queue delays, ping-pong handoffs, and meeting drag.

**WorkFlowLeak** is the underlying workplace friction intelligence engine that detects operational drag and calculates deduplicated waste.

**WorkFlowLeak EX** is the autonomous agentic platform built on top of WorkFlowLeak intelligence. It transforms passive operational reporting into a closed-loop autonomous system:

$$\textbf{SENSE} \longrightarrow \textbf{UNDERSTAND} \longrightarrow \textbf{DECIDE} \longrightarrow \textbf{ACT} \longrightarrow \textbf{VERIFY} \longrightarrow \textbf{LEARN} \longrightarrow \textbf{SENSE}$$

1. **SENSE**: Detects workplace friction across tickets, PRs, and calendars.
2. **UNDERSTAND**: Investigates ticket history and handoffs to isolate true systemic bottlenecks.
3. **DECIDE**: Formulates structured, governed remediation plans with transparent risk assessment.
4. **ACT**: Executes safe, authorized actions via tool adapters (Freshworks, Jira, GitHub).
5. **VERIFY**: Measures immediate execution results and projects capacity recovery.
6. **LEARN**: Persists resolution recipes into **Organizational Memory** to permanently prevent recurrence.

---

## 2. Multi-Agent System Architecture

WorkFlowLeak EX coordinates four specialized TypeScript agents via a central orchestrator:

```
                            EMPLOYEE / TELEMETRY SIGNAL
                                         │
                                         ▼
                            [Experience Orchestrator]
                                         │
         ┌───────────────────────────────┼───────────────────────────────┐
         ▼                               ▼                               ▼
 [Experience Agent]             [Root Cause Agent]             [Resolution Agent]
 (Senses wait times,            (Investigates ticket history,  (Formulates fast-lane
  handoffs, SLA drag)            handoffs, evidence graph)      remediation action)
         │                               │                               │
         └───────────────────────────────┼───────────────────────────────┘
                                         ▼
                                [Governance Agent]
                        (Evaluates Risk: LOW / MED / HIGH)
                                         │
                 ┌───────────────────────┴───────────────────────┐
                 ▼ (Autonomous Execution)                        ▼ (Human Sign-Off)
        [Tool / MCP Layer]                               [Action Center Queue]
   (Freshworks Sandbox / Live API)                               │
                 │                                               ▼
                 └────────────────────────────────────────→ [Execution]
                                                                 │
                                                                 ▼
                                                        [Impact Modeling]
                                                                 │
                                                                 ▼
                                                      [Organizational Memory]
```

### Agent Roles & Responsibilities
- **Experience Agent**: Evaluates friction signals, assigns severity (Critical, High, Medium, Low), and builds structured `ExperienceSignal` objects.
- **Root Cause Agent**: Traverses chronological ticket activity logs, computes reassignment counts, and identifies the root cause with confidence scoring.
- **Resolution Agent**: Synthesizes concrete remediation recipes, before/after metric deltas, and recoverable capacity estimates.
- **Governance Agent**: Enforces policy rules (`POL-AUTO-LOW-01`, `POL-REQ-APPROVAL-HIGH`), categorizing actions by risk and gating high-risk changes behind human approval.
- **Experience Orchestrator**: Coordinates turn-taking, passes context between agents, streams real-time thoughts to the UI, and logs audit events.

---

## 3. Capability Status Inventory (Real vs. Simulated vs. Projected)

WorkFlowLeak EX maintains complete technical transparency regarding implemented vs. prototype features:

| Component | Status | Implementation Details |
| :--- | :--- | :--- |
| **WorkFlowLeak Heuristics Engine** | **REAL / IMPLEMENTED** | Heuristic leak detection, adjusted waste formulas, CSV parsing, Firestore reports. |
| **Multi-Agent Orchestration** | **REAL / IMPLEMENTED** | 4 genuine TypeScript agents + orchestrator with real-time thought callbacks. |
| **Deterministic EX Score** | **REAL / IMPLEMENTED** | Mathematical model across 5 weighted dimensions (Velocity, Handoffs, Ownership, Rework, Meetings). |
| **Governance & Approval Queue** | **REAL / IMPLEMENTED** | Policy engine, risk classification, and interactive human-in-the-loop modal. |
| **Freshworks Integration** | **PROTOTYPE / SANDBOX** | Typed sandbox adapter for simulated ticket actions. Server-side live adapter is ROADMAP. |
| **SLA & Capacity Improvement** | **PROJECTED IMPACT** | Immediate 72h $\to$ 12h resolution is a policy-based SLA projection; execution success is simulated in sandbox. |
| **Standalone MCP Server** | **ROADMAP** | Standalone JSON-RPC daemon transport over stdio/SSE planned for production. |

---

## 4. Freshworks Agent Studio & MCP Integration

### A. Freshworks Agent Studio Action Provider
WorkFlowLeak EX defines four standard action contracts for Freshworks Agent Studio:
1. `workleak_detect_friction`: Invoked to detect SLA drag and ticket ping-pong.
2. `workleak_get_root_cause`: Isolates queue routing bottlenecks from audit trails.
3. `workleak_execute_resolution`: Executes group reassignments, priority elevation, and notifications.
4. `workleak_measure_impact`: Compares pre-action baseline with post-action SLA and records organizational patterns.

### B. MCP-Ready Tool Layer
- `freshworks_get_ticket`: Retrieves ticket metadata and status.
- `freshworks_get_ticket_history`: Analyzes timeline events and handoffs.
- `freshworks_update_ticket`: Simulates changes to ticket group, priority, or responder.
- `freshworks_add_reply`: Appends private audit notes or employee portal notifications.
- `workleak_record_outcome`: Commits resolution patterns into Organizational Memory.

---

## 5. Primary Demo Golden Path

1. **Employee Inquiry**: User inquires in Assistant: *"My VPN request has been pending for three days."*
2. **Friction Sensing**: Experience Agent identifies a 72-hour stall, 4 queue handoffs, and 31 similar cases.
3. **Forensic Investigation**: Root Cause Agent retrieves Freshworks ticket #4921 history and isolates a manual approval routing bottleneck (91% confidence).
4. **Action Formulation**: Resolution Agent proposes fast-lane reassignment to the IT Access Team under Standard Developer Policy.
5. **Governance Verification**: Governance Agent evaluates policy `POL-AUTO-LOW-01` (Low Risk, fully reversible $\to$ Autonomous Execution Approved).
6. **Tool Execution**: Freshworks Adapter executes ticket update, logs an internal audit note, and notifies the requester.
7. **Impact Projection**: Projected resolution latency drops from 72h $\to$ 12h, saving 94 hours/month ($8,930/mo capacity).
8. **Organizational Memory**: Pattern is saved to permanently streamline future VPN requests.

---

## 6. Deterministic EX Health Score Model

The Employee Experience Score is calculated mathematically (0–100 scale) with zero LLM hallucination:

$$\text{EX Score} = 0.30 \cdot S_{\text{velocity}} + 0.25 \cdot S_{\text{resolution}} + 0.15 \cdot S_{\text{handoffs}} + 0.15 \cdot S_{\text{rework}} + 0.10 \cdot S_{\text{ownership}} + 0.05 \cdot S_{\text{meetings}}$$

Every score is 100% explainable and inspectable in the **EX Command Center**.

---

## 7. Running Locally

### Prerequisites
- Node.js 18+
- npm

### Installation & Run
```bash
# Clone the repository
git clone https://github.com/vthirumalai882590-gif/WorkLeak_X.git
cd workleak

# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production verification
npm run build
```

### Freshworks Integration — PROTOTYPE / SANDBOX

The current browser demonstration uses a typed Freshworks sandbox adapter for safe simulated tool execution.

Live Freshworks API execution is reserved for a server-side production adapter and is currently ROADMAP.

No live Freshworks credentials are exposed to the browser.

---

## 8. Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide icons, Recharts
- **Persistence**: Firebase Auth, Cloud Firestore (workspace isolation)
- **AI/LLM**: Google Gemini API via Vercel serverless functions
- **Architecture**: Multi-Agent Orchestration, MCP-Ready Tool Registry, Freshworks Agent Studio Action Provider

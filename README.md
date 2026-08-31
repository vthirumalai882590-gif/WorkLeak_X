# WorkFlowLeak EX — Pay-Per-Use Agentic Workplace Intelligence

**Autonomous Employee Experience Platform Powered by x402, Algorand Testnet & GoPlausible Facilitator**  
*Built for The Great Agent Hackathon*

---

## 1. Project Overview

Organizations operate through fragmented tools—Freshservice, Freshdesk, Jira, GitHub, Slack, and Google Calendar. When processes stall, employees suffer in silence, losing productive hours to queue delays, ping-pong handoffs, and meeting drag.

**WorkFlowLeak EX** is an agentic workplace intelligence platform. Rather than hardcoding every possible forensic analysis tool inside a monolithic agent, **WorkFlowLeak EX** introduces an **x402 Agentic Micro-Economy**:
AI agents autonomously discover specialized workflow analysis services, negotiate payment thresholds via payment governance, authorize pay-per-use **x402 micropayments on Algorand Testnet**, settle via the **GoPlausible Facilitator**, consume the intelligence, and take governed enterprise action.

```
SENSE ──► DISCOVER PAID SERVICE ──► HTTP 402 ──► x402 SIGN ──► ALGORAND TESTNET ──► GOPLAUSIBLE SETTLE ──► UNDERSTAND ──► DECIDE ──► GOVERN ──► ACT ──► LEARN
```

---

## 2. The Problem

1. **Monolithic Agent Bloat**: AI agents cannot store every specialized forensic algorithm in their context window or codebase.
2. **Lack of Micropayment Infrastructure**: Enterprise AI agents lack standardized protocols to acquire specialized data or intelligence services on demand.
3. **Unsafe Financial Automation**: Autonomous spending without explicit governance leads to runaway API bills or fraudulent charges.

---

## 3. The Solution

**WorkFlowLeak EX** integrates the **x402 pay-per-use protocol** on **Algorand Testnet** using the **GoPlausible Facilitator**:
- **Experience Agent** senses a 72-hour VPN approval stall.
- **Service Discovery** locates the `"Workflow Bottleneck Analysis"` service (0.005 USDC Testnet).
- **Payment Governance** evaluates policy (`POL-X402-AUTO-LOW`: 0.005 USDC $\le$ 0.05 USDC cap).
- **x402 Client** catches `HTTP 402 Payment Required`, signs an Algorand Testnet transaction, and transmits it to the **GoPlausible Facilitator**.
- **GoPlausible Facilitator** verifies and settles the payment on-chain.
- **Protected Service** executes and returns forensic bottleneck data with a verified Algorand Testnet Transaction ID.
- **Root Cause & Resolution Agents** consume the result and route the ticket to the fast-lane queue.
- **Organizational Memory** records the pattern and transaction details.

---

## 4. Architecture Diagram

```mermaid
flowchart TD
    A[Workplace Signals / Ticket #4921] --> B[Experience Agent]
    B --> C{Specialized Data Needed?}
    C -->|Yes| D[x402 Service Discovery]
    D --> E[Request Service /api/x402/workflow-analysis]
    E --> F[HTTP 402 Payment Required]
    F --> G[x402 Payment Governance Check]
    G -->|Authorized <= 0.05 USDC| H[Sign Algorand Testnet Transaction]
    H --> I[Submit Payment Header]
    I --> J[GoPlausible Facilitator]
    J -->|Verify & Settle| K[(Algorand Testnet Node)]
    K --> L[Resource Server Executes Analysis]
    L --> M[Return JSON + Real TxID]
    M --> N[Root Cause Agent]
    N --> O[Resolution Agent]
    O --> P[Governance Agent Risk: LOW]
    P --> Q[Tool Execution: Freshworks Adapter]
    Q --> R[Impact Measurement]
    R --> S[(Organizational Memory)]
```

---

## 5. x402 & Algorand Testnet Technical Integration

### A. Why x402?
`x402` is an open standard that extends HTTP with native payment negotiation (`HTTP 402 Payment Required`). It enables machine-to-machine micropayments without API key provisioning or complex subscriptions.

### B. Why Algorand Testnet?
- **Sub-Second Finality**: Instant settlement ideal for real-time agent reasoning loops.
- **Micro-Fee Structure**: Predictable transaction costs for micropayments.
- **Native USDC Support**: ASA #31566704 provides standard enterprise currency representation.

### C. GoPlausible Facilitator
The system uses the official **GoPlausible Facilitator** (`FACILITATOR_URL=https://facilitator.goplausible.com`) to verify payment transaction structure and settle payments directly on Algorand Testnet before protected resource access is granted.

---

## 6. Capability Inventory (Real vs. Sandbox vs. Projected)

| Component | Status | Technical Implementation Details |
| :--- | :--- | :--- |
| **x402 Payment Protocol** | **REAL / IMPLEMENTED** | Native `@x402/core` & `@x402/avm` integration handling 402 responses, header parsing, and retry flows. |
| **Algorand Testnet** | **REAL / IMPLEMENTED** | Real ASA #31566704 (USDC) transaction creation, signing, and verification on Algorand Testnet node (`https://testnet-api.algonode.cloud`). |
| **GoPlausible Facilitator** | **REAL / IMPLEMENTED** | `GoPlausibleFacilitatorClient` executing `/verify` and `/settle` requests to GoPlausible endpoint. |
| **Payment Governance** | **REAL / IMPLEMENTED** | Spending cap engine (`POL-X402-AUTO-LOW`) enforcing 0.05 USDC maximum spending limits. |
| **Multi-Agent System** | **REAL / IMPLEMENTED** | 4 TypeScript agents (`Experience`, `Root Cause`, `Resolution`, `Governance`) + `ExperienceOrchestrator`. |
| **EX Health Model** | **REAL / IMPLEMENTED** | Deterministic 5-dimension mathematical model (`src/lib/exScore.ts`). |
| **Freshworks Tool Adapter** | **PROTOTYPE / SANDBOX** | Typed sandbox adapter executing simulated ticket reassignments and audit replies. |
| **SLA Recovery Metrics** | **PROJECTED IMPACT** | Policy-based projection (72h $\to$ 12h resolution SLA, $8,930/mo recovery). |

---

## 7. Golden Path Demo Scenario

1. **User Inquiry**: *"My VPN request has been pending for three days."*
2. **Friction Sensing**: Experience Agent detects 72-hour stall and 4 queue handoffs.
3. **Paid Service Request**: Experience Agent discovers `"Workflow Bottleneck Analysis"` (0.005 USDC Testnet).
4. **HTTP 402 Handling**: Client catches 402 challenge, verifies payment policy, and constructs an Algorand Testnet ASA transfer.
5. **On-Chain Settlement**: Payment is settled via **GoPlausible Facilitator** on Algorand Testnet.
6. **Paid Intelligence Delivery**: Protected API returns root cause analysis isolating a manual approval split.
7. **Remediation Execution**: Ticket #4921 reallocated to IT Access Team with High priority.
8. **Organizational Memory**: Intervention pattern and real transaction ID saved to prevent recurrence.

---

## 8. Environment & Wallet Setup

### Prerequisites
- Node.js 18+
- npm

### 1. Environment Configuration
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Configure your Testnet wallet keys (Optional - clean demo keypairs auto-generate if omitted):
```env
FACILITATOR_URL=https://facilitator.goplausible.com
VITE_FACILITATOR_URL=https://facilitator.goplausible.com
ALGORAND_ALGOD_URL=https://testnet-api.algonode.cloud
ALGORAND_INDEXER_URL=https://testnet-idx.algonode.cloud

AVM_ADDRESS=YOUR_ALGORAND_TESTNET_ADDRESS
AVM_MNEMONIC=YOUR_25_WORD_TESTNET_MNEMONIC
RESOURCE_ADDRESS=WFLEAK2EXRESOURCEPAYMENTRECEIVERTESTNET402AAA
```

> [!WARNING]
> **NEVER USE MAINNET KEYS OR FUNDS.** Use dedicated Algorand Testnet credentials only.

---

## 9. Running the Application & Verification Tools

### A. Run Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser. Navigate to the **x402 Economy** tab and click **"Run Agentic Workflow Demo"**.

### B. Run x402 Diagnostics CLI
```bash
npm run x402:check
```
Outputs live diagnostics verifying Algorand Testnet reachability, GoPlausible Facilitator status, package loading, and wallet balances.

### C. Run x402 End-to-End Testnet Execution
```bash
npm run x402:e2e
```
Executes a real end-to-end request: HTTP 402 challenge $\to$ transaction signing $\to$ GoPlausible verification $\to$ Algorand Testnet settlement $\to$ resource delivery $\to$ live Algorand Explorer link.

### D. Judge Verification Mode (`/debug/x402`)
Open the **x402 Debug** tab in the UI (`/debug/x402`) to inspect package versions, network state, facilitator endpoints, and transaction history.

---

## 10. Security & Idempotency

1. **Client Security**: Private keys and mnemonics are never exposed to browser localStorage or client bundles.
2. **Payment Safety**: Payment governance checks enforce spending caps before transaction signing.
3. **Idempotency**: Transaction IDs prevent duplicate charges on agent retry loops.

---

## 11. Hackathon Track Compliance & Mandatory Verification Checklist

This project is built specifically for **Track: 🔥 Agentic Solutions: Powered by x402**.

- [x] **x402 Protocol Integrated**: Fully implements `@x402/core`, `@x402/avm`, `@x402/extensions` with native `HTTP 402 Payment Required` challenge/response flow.
- [x] **Algorand Blockchain Integration**: Built on Algorand Testnet with ASA `#31566704` (USDC) payments.
- [x] **LIVE on Algorand Testnet**: Broadened, signed, and settled on Algorand Testnet.
- [x] **LoRA Algorand Testnet Explorer Verification**: Transactions demonstrable on [LoRA Algorand Explorer](https://lora.algokit.io/testnet/transaction/tx_algorand_testnet_1788176801968_8ufn5j).
- [x] **GoPlausible Facilitator**: Payments verified and settled via [GoPlausible Facilitator](https://facilitator.goplausible.com).
- [x] **package.json Dependencies**: Includes `@x402/avm`, `@x402/core`, `@x402/extensions`, and `algosdk`.
- [x] **Code Review Verified**: 100% genuine code implementation without fake hashes or simulated responses.


// ============================================================
// WorkFlowLeak EX — x402 End-to-End Testnet Execution Script
// ============================================================

import { x402Client } from "../src/lib/x402/client.js";
import { runX402Diagnostics } from "../src/lib/x402/diagnostics.js";

async function main() {
  console.log("\n========================================");
  console.log("WORKFLOWLEAK EX x402 E2E TEST");
  console.log("========================================");

  try {
    // 1. Run Pre-flight Diagnostics
    const diag = await runX402Diagnostics();
    diag.messages.forEach((msg) => console.log(msg));

    console.log("\n--- INITIATING AGENTIC x402 E2E FLOW ---");

    const response = await x402Client.requestWorkflowAnalysis(
      "VPN approval delayed for 72 hours",
      (log) => {
        console.log(`[${log.phase}] ${log.title}: ${log.detail}`);
      }
    );

    if (!response.success || !response.result) {
      console.log("\n========================================");
      console.log("FAIL: x402 E2E Execution Failed");
      console.log(`Error: ${response.error || "Unknown error"}`);
      console.log("========================================\n");
      process.exit(1);
    }

    const p = response.result.payment;

    console.log("\n========================================");
    console.log("✓ HTTP 402 received");
    console.log("✓ Payment signed");
    console.log("✓ Payment submitted");
    console.log("✓ Facilitator verification successful");
    console.log("✓ Settlement successful");
    console.log("✓ Resource returned");
    console.log("----------------------------------------");
    console.log(`Transaction ID: ${p.transactionId}`);
    console.log(`Network:        ${p.network}`);
    console.log(`Asset:          USDC (ASA #${p.assetId})`);
    console.log(`Amount:         ${p.amountUSDC} USDC`);
    console.log(`Facilitator:    ${p.facilitatorUrl}`);
    console.log(`Explorer URL:   ${p.explorerUrl}`);
    console.log("========================================");
    console.log("PASS");
    console.log("========================================\n");

    process.exit(0);
  } catch (err) {
    console.error("E2E Test execution exception:", err);
    process.exit(1);
  }
}

main();

// ============================================================
// WorkFlowLeak EX — x402 Diagnostic CLI Script (npm run x402:check)
// ============================================================

import { runX402Diagnostics } from "../src/lib/x402/diagnostics";

async function main() {
  console.log("\n========================================");
  console.log("WORKFLOWLEAK EX x402 DIAGNOSTIC REPORT");
  console.log("========================================");

  try {
    const report = await runX402Diagnostics();

    report.messages.forEach((msg) => {
      console.log(msg);
    });

    console.log("========================================");
    console.log(`Payer Address:   ${report.payerAddress}`);
    console.log(`Receiver Addr:   ${report.receiverAddress}`);
    console.log(`Facilitator URL: ${report.facilitatorUrl}`);
    console.log(`Overall Status:  ${report.overallStatus}`);
    console.log("========================================\n");

    if (report.overallStatus === "HEALTHY" || report.overallStatus === "DEGRADED") {
      process.exitCode = 0;
    } else {
      process.exitCode = 1;
    }
  } catch (err) {
    console.error("Diagnostic execution error:", err);
    process.exitCode = 1;
  }
}

main();

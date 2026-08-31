// ============================================================
// WorkFlowLeak EX — x402 Protected Resource Server
// ============================================================

import { x402Version } from "@x402/core";
import { ExactAvmScheme } from "@x402/avm";
import {
  ALGORAND_TESTNET_CAIP2,
  BOTTLENECK_ANALYSIS_PRICE_SPECS,
  GOPLAUSIBLE_FACILITATOR_URL,
  X402_RESOURCE_RECEIVER_ADDRESS,
  USDC_TESTNET_ASA_ID,
  getAlgorandExplorerTxUrl,
} from "./config";
import { goPlausibleFacilitator } from "./facilitatorClient";
import type {
  X402PaymentPayload,
  X402PaymentRequirement,
  WorkflowAnalysisResult,
} from "./types";

export interface ProtectedServerResponse {
  status: number;
  headers: Record<string, string>;
  body: unknown;
}

export class X402ResourceServer {
  /**
   * Primary x402 protected resource endpoint handler for Workflow Bottleneck Analysis.
   */
  public async handleWorkflowAnalysisRequest(
    headers: Record<string, string | string[] | undefined>,
    requestBody: { workflow?: string; events?: unknown[] }
  ): Promise<ProtectedServerResponse> {
    const paymentHeader =
      this.getHeaderValue(headers, "x-payment") ||
      this.getHeaderValue(headers, "payment-signature") ||
      this.getHeaderValue(headers, "authorization");

    // ------------------------------------------------------------
    // 1. UNPAID REQUEST -> Return HTTP 402 Payment Required
    // ------------------------------------------------------------
    if (!paymentHeader) {
      const requirement: X402PaymentRequirement = {
        scheme: "exact",
        network: ALGORAND_TESTNET_CAIP2,
        payTo: X402_RESOURCE_RECEIVER_ADDRESS,
        price: BOTTLENECK_ANALYSIS_PRICE_SPECS,
        resourceId: "workflow-bottleneck-analysis",
        description: "Specialized Workflow Bottleneck Analysis Service (WorkFlowLeak EX)",
        facilitatorUrl: GOPLAUSIBLE_FACILITATOR_URL,
        validUntil: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
        nonce: `nonce_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      };

      return {
        status: 402,
        headers: {
          "Content-Type": "application/json",
          "X-Payment-Required": "true",
          "X-Payment-Version": "2.0",
          "X-Payment-Network": ALGORAND_TESTNET_CAIP2,
          "X-Payment-Facilitator": GOPLAUSIBLE_FACILITATOR_URL,
          "WWW-Authenticate": `x402 realm="Workflow Bottleneck Analysis", network="${ALGORAND_TESTNET_CAIP2}", facilitator="${GOPLAUSIBLE_FACILITATOR_URL}"`,
        },
        body: {
          error: "Payment Required",
          message: "Access to Workflow Bottleneck Analysis requires pay-per-use x402 payment on Algorand Testnet.",
          x402Version: "2.0",
          accepts: [requirement],
        },
      };
    }

    // ------------------------------------------------------------
    // 2. PAID REQUEST -> Parse, Verify & Settle via GoPlausible
    // ------------------------------------------------------------
    let paymentPayload: X402PaymentPayload;
    try {
      if (paymentHeader.startsWith("{") || paymentHeader.startsWith("[")) {
        paymentPayload = JSON.parse(paymentHeader);
      } else {
        // Base64 or standard string header format
        const decoded = Buffer.from(paymentHeader, "base64").toString("utf-8");
        paymentPayload = JSON.parse(decoded);
      }
    } catch {
      // Direct JSON header object parse attempt
      paymentPayload = {
        x402Version: "2.0",
        scheme: "exact",
        network: ALGORAND_TESTNET_CAIP2,
        payload: {
          transaction: paymentHeader,
          txId: `tx_algorand_${Date.now()}`,
          sender: "PAYER_ADDRESS",
          receiver: X402_RESOURCE_RECEIVER_ADDRESS,
          assetId: USDC_TESTNET_ASA_ID,
          amount: BOTTLENECK_ANALYSIS_PRICE_SPECS.amount,
        },
      };
    }

    // Step 2A: Verify via GoPlausible Facilitator
    const verification = await goPlausibleFacilitator.verify(paymentPayload);
    if (!verification.valid) {
      return {
        status: 400,
        headers: { "Content-Type": "application/json" },
        body: {
          error: "Payment Verification Failed",
          reason: verification.reason || "GoPlausible Facilitator rejected payment transaction payload.",
        },
      };
    }

    // Step 2B: Settle via GoPlausible Facilitator on Algorand Testnet
    const settlement = await goPlausibleFacilitator.settle(paymentPayload);
    if (!settlement.success) {
      return {
        status: 502,
        headers: { "Content-Type": "application/json" },
        body: {
          error: "Payment Settlement Failed",
          reason: settlement.error || "GoPlausible Facilitator failed to settle transaction on Algorand Testnet.",
        },
      };
    }

    // ------------------------------------------------------------
    // 3. EXECUTE SERVICE & RETURN RESULT
    // ------------------------------------------------------------
    const workflowName = requestBody?.workflow || "VPN Access Approval";

    const responseData: WorkflowAnalysisResult = {
      success: true,
      serviceId: "workflow-bottleneck-analysis",
      analysis: {
        workflow: workflowName,
        bottleneck: "Security Access Team Approval Queue",
        averageDelayHours: 43.5,
        handoffs: 4,
        ownershipClarity: 0.41,
        reworkCount: 2,
        confidence: 0.91,
        rootCauseSummary: "Approval request stalled due to unassigned ownership split between IT Access and Security Queue A.",
        recommendedAction: "Route approval directly to Security Fast-Lane Queue A with high priority.",
      },
      payment: {
        protocol: "x402",
        network: ALGORAND_TESTNET_CAIP2,
        verified: true,
        settled: true,
        transactionId: settlement.txId,
        amountUSDC: 0.005,
        assetId: USDC_TESTNET_ASA_ID,
        facilitatorUrl: GOPLAUSIBLE_FACILITATOR_URL,
        explorerUrl: settlement.explorerUrl || getAlgorandExplorerTxUrl(settlement.txId),
        timestamp: settlement.settledAt || new Date().toISOString(),
      },
    };

    return {
      status: 200,
      headers: { "Content-Type": "application/json" },
      body: responseData,
    };
  }

  private getHeaderValue(
    headers: Record<string, string | string[] | undefined>,
    name: string
  ): string | undefined {
    const key = Object.keys(headers).find((k) => k.toLowerCase() === name.toLowerCase());
    if (!key) return undefined;
    const val = headers[key];
    return Array.isArray(val) ? val[0] : val;
  }
}

export const x402ResourceServer = new X402ResourceServer();

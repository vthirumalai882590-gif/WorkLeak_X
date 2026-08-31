// ============================================================
// WorkFlowLeak EX — x402 Payment Governance Engine
// ============================================================

import { MAX_AGENT_PAYMENT_USDC, X402_SERVICES, ALGORAND_TESTNET_CAIP2 } from "./config";
import type { X402PaymentGovernanceResult } from "./types";

export class X402PaymentGovernance {
  /**
   * Evaluates financial and policy compliance before an agent authorizes an x402 payment.
   */
  public evaluatePayment(
    serviceId: string,
    requestedPriceUSDC: number,
    network: string,
    workspaceMaxLimitUSDC: number = MAX_AGENT_PAYMENT_USDC
  ): X402PaymentGovernanceResult {
    // 1. Verify service identity
    const catalogItem = X402_SERVICES.find((s) => s.serviceId === serviceId);
    if (!catalogItem) {
      return {
        authorized: false,
        reason: `Service '${serviceId}' is not registered in the approved enterprise service catalog.`,
        requiresHumanApproval: true,
        serviceId,
        priceUSDC: requestedPriceUSDC,
        maxLimitUSDC: workspaceMaxLimitUSDC,
      };
    }

    // 2. Network safety check
    if (network !== ALGORAND_TESTNET_CAIP2) {
      return {
        authorized: false,
        reason: `Payment network '${network}' is not permitted. Only Algorand Testnet ('${ALGORAND_TESTNET_CAIP2}') is authorized for agent execution.`,
        requiresHumanApproval: true,
        serviceId,
        priceUSDC: requestedPriceUSDC,
        maxLimitUSDC: workspaceMaxLimitUSDC,
      };
    }

    // 3. Price threshold & spending policy check
    if (requestedPriceUSDC > workspaceMaxLimitUSDC) {
      return {
        authorized: false,
        reason: `Requested service cost (${requestedPriceUSDC} USDC) exceeds maximum autonomous spending threshold (${workspaceMaxLimitUSDC} USDC). Human financial approval required.`,
        requiresHumanApproval: true,
        serviceId,
        priceUSDC: requestedPriceUSDC,
        maxLimitUSDC: workspaceMaxLimitUSDC,
      };
    }

    // 4. Autonomous authorization granted
    return {
      authorized: true,
      reason: `Payment authorized under policy POL-X402-AUTO-LOW (${requestedPriceUSDC} USDC <= limit of ${workspaceMaxLimitUSDC} USDC on Algorand Testnet).`,
      requiresHumanApproval: false,
      serviceId,
      priceUSDC: requestedPriceUSDC,
      maxLimitUSDC: workspaceMaxLimitUSDC,
    };
  }
}

export const x402Governance = new X402PaymentGovernance();

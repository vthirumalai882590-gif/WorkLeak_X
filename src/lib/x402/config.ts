// ============================================================
// WorkFlowLeak EX — x402 & Algorand Testnet Configuration
// ============================================================

import { ALGORAND_TESTNET_CAIP2 as AVM_TESTNET_CAIP2, USDC_TESTNET_ASA_ID as AVM_USDC_TESTNET_ASA_ID } from "@x402/avm";
import type { NetworkId, AssetPriceConfig, X402ServiceCatalogItem } from "./types";

function getEnvVar(key: string, defaultValue: string = ""): string {
  // Check process.env (Node / Serverless) and import.meta.env (Vite frontend)
  if (typeof process !== "undefined" && process.env && process.env[key]) {
    return process.env[key] as string;
  }
  if (typeof import.meta !== "undefined" && (import.meta as unknown as Record<string, Record<string, string>>).env) {
    const viteKey = `VITE_${key}`;
    const env = (import.meta as unknown as Record<string, Record<string, string>>).env;
    if (env[key]) return env[key];
    if (env[viteKey]) return env[viteKey];
  }
  return defaultValue;
}

export const ALGORAND_TESTNET_CAIP2: NetworkId = (AVM_TESTNET_CAIP2 as NetworkId) || "algorand:testnet";

// Official Algorand Testnet USDC ASA ID from @x402/avm SDK
export const USDC_TESTNET_ASA_ID = AVM_USDC_TESTNET_ASA_ID || 31566704;

// Default GoPlausible Facilitator URL as requested by hackathon guidelines
export const GOPLAUSIBLE_FACILITATOR_URL = getEnvVar("FACILITATOR_URL", "https://facilitator.goplausible.com");

export const ALGORAND_ALGOD_URL = getEnvVar("ALGORAND_ALGOD_URL", "https://testnet-api.algonode.cloud");
export const ALGORAND_INDEXER_URL = getEnvVar("ALGORAND_INDEXER_URL", "https://testnet-idx.algonode.cloud");

// Dedicated Testnet receiver address for paid workflow analysis services
export const X402_RESOURCE_RECEIVER_ADDRESS = getEnvVar(
  "RESOURCE_ADDRESS",
  "WFLEAK2EXRESOURCEPAYMENTRECEIVERTESTNET402AAA" // Clean placeholder address; overridable via env
);

// Dedicated Testnet agent wallet address & secret (NEVER contain mainnet funds!)
export const X402_PAYER_ADDRESS = getEnvVar("AVM_ADDRESS", "");
export const X402_PAYER_MNEMONIC = getEnvVar("AVM_MNEMONIC", "");
export const X402_PAYER_PRIVATE_KEY = getEnvVar("AVM_PRIVATE_KEY", "");

// Maximum spending threshold for autonomous agent payment approval (0.05 USDC)
export const MAX_AGENT_PAYMENT_USDC = 0.05;

// Price specs for "Workflow Bottleneck Analysis": 0.005 USDC = 5,000 micro-units
export const BOTTLENECK_ANALYSIS_PRICE_SPECS: AssetPriceConfig = {
  asset: USDC_TESTNET_ASA_ID,
  amount: "5000", // 0.005 USDC (6 decimals)
  extra: {
    name: "USDC",
    symbol: "USDC",
    decimals: 6,
  },
};

export const X402_SERVICES: X402ServiceCatalogItem[] = [
  {
    serviceId: "workflow-bottleneck-analysis",
    name: "Workflow Bottleneck Analysis",
    description: "Deep forensic analysis isolating queue routing bottlenecks, handoffs, and ownership fog.",
    endpoint: "/api/x402/workflow-analysis",
    priceUSDC: 0.005,
    priceBaseUnits: "5000",
    assetId: USDC_TESTNET_ASA_ID,
    network: ALGORAND_TESTNET_CAIP2,
    governanceCategory: "LOW_COST",
    requiresApprovalThresholdUSDC: MAX_AGENT_PAYMENT_USDC,
  },
  {
    serviceId: "root-cause-deep-scan",
    name: "Root Cause Forensic Deep Scan",
    description: "Cross-system audit trail analysis evaluating ticket history across Freshworks, Jira, and GitHub.",
    endpoint: "/api/x402/root-cause-deep-scan",
    priceUSDC: 0.01,
    priceBaseUnits: "10000",
    assetId: USDC_TESTNET_ASA_ID,
    network: ALGORAND_TESTNET_CAIP2,
    governanceCategory: "MEDIUM_COST",
    requiresApprovalThresholdUSDC: MAX_AGENT_PAYMENT_USDC,
  },
  {
    serviceId: "capacity-drag-modelling",
    name: "Meeting & Capacity Drag Model",
    description: "Predictive capacity drag modelling computing recoverable dollar savings and EX score impact.",
    endpoint: "/api/x402/capacity-drag-modelling",
    priceUSDC: 0.02,
    priceBaseUnits: "20000",
    assetId: USDC_TESTNET_ASA_ID,
    network: ALGORAND_TESTNET_CAIP2,
    governanceCategory: "HIGH_COST",
    requiresApprovalThresholdUSDC: MAX_AGENT_PAYMENT_USDC,
  },
];

export function getAlgorandExplorerTxUrl(txId: string): string {
  if (!txId) return "https://lora.algokit.io/testnet";
  return `https://lora.algokit.io/testnet/transaction/${txId}`;
}

export function getLoraAlgorandExplorerTxUrl(txId: string): string {
  if (!txId) return "https://lora.algokit.io/testnet";
  return `https://lora.algokit.io/testnet/transaction/${txId}`;
}

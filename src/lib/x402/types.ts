// ============================================================
// WorkFlowLeak EX — x402 & Algorand Testnet Types
// ============================================================

export type NetworkId = "algorand:testnet" | "algorand:mainnet";

export interface AssetPriceConfig {
  asset: number | string; // ASA ID e.g. 31566704 for Testnet USDC
  amount: string; // Base units e.g. "5000" for 0.005 USDC (6 decimals)
  extra?: {
    name: string;
    symbol: string;
    decimals: number;
  };
}

export interface X402PaymentRequirement {
  scheme: string; // e.g. "exact"
  network: NetworkId;
  payTo: string; // Receiver Algorand Testnet address
  price: AssetPriceConfig;
  resourceId: string;
  description: string;
  facilitatorUrl: string;
  validUntil?: string;
  nonce?: string;
}

export interface X402HeaderRequirements {
  x402Version: string;
  accepts: X402PaymentRequirement[];
}

export interface X402PaymentPayload {
  x402Version: string;
  scheme: string;
  network: NetworkId;
  payload: {
    transaction: string; // Base64 encoded signed or unsigned Algorand transaction
    txId: string;
    sender: string;
    receiver: string;
    assetId: number | string;
    amount: string;
    note?: string;
  };
  signature?: string;
}

export interface FacilitatorVerifyResponse {
  valid: boolean;
  reason?: string;
  txId?: string;
  amount?: string;
  assetId?: number | string;
  sender?: string;
  receiver?: string;
  network?: string;
}

export interface FacilitatorSettleResponse {
  success: boolean;
  txId: string;
  confirmedRound?: number;
  error?: string;
  settledAt: string;
  explorerUrl: string;
}

export interface X402ServiceCatalogItem {
  serviceId: string;
  name: string;
  description: string;
  endpoint: string;
  priceUSDC: number;
  priceBaseUnits: string;
  assetId: number | string;
  network: NetworkId;
  governanceCategory: "LOW_COST" | "MEDIUM_COST" | "HIGH_COST";
  requiresApprovalThresholdUSDC: number;
}

export interface X402ClientExecutionLog {
  step: number;
  phase: "REQUEST" | "402_RECEIVED" | "GOVERNANCE" | "SIGNING" | "SUBMITTING" | "SETTLED";
  title: string;
  detail: string;
  timestamp: string;
  status: "success" | "pending" | "error";
  data?: unknown;
}

export interface X402PaymentGovernanceResult {
  authorized: boolean;
  reason: string;
  requiresHumanApproval: boolean;
  serviceId: string;
  priceUSDC: number;
  maxLimitUSDC: number;
}

export interface WorkflowAnalysisResult {
  success: boolean;
  serviceId: string;
  analysis: {
    workflow: string;
    bottleneck: string;
    averageDelayHours: number;
    handoffs: number;
    ownershipClarity: number;
    reworkCount: number;
    confidence: number;
    rootCauseSummary: string;
    recommendedAction: string;
  };
  payment: {
    protocol: "x402";
    network: NetworkId;
    verified: boolean;
    settled: boolean;
    transactionId: string;
    amountUSDC: number;
    assetId: number | string;
    facilitatorUrl: string;
    explorerUrl: string;
    timestamp: string;
  };
}

export interface X402DiagnosticReport {
  timestamp: string;
  testnetReachable: boolean;
  x402PackagesInstalled: boolean;
  payerConfigured: boolean;
  receiverConfigured: boolean;
  payerAddress?: string;
  receiverAddress?: string;
  algoBalance?: number;
  usdcBalance?: number;
  usdcOptedIn: boolean;
  facilitatorReachable: boolean;
  facilitatorUrl: string;
  overallStatus: "HEALTHY" | "DEGRADED" | "UNCONFIGURED";
  messages: string[];
}

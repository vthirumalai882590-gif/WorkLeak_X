// ============================================================
// WorkFlowLeak EX — Serverless API Route: /api/x402/workflow-analysis
// ============================================================

import { x402ResourceServer } from "../../src/lib/x402/server";

interface VercelRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  setHeader(name: string, value: string): void;
  status(code: number): VercelResponse;
  json(body: unknown): void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS Headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Payment, Payment-Signature"
  );
  res.setHeader(
    "Access-Control-Expose-Headers",
    "X-Payment-Required, X-Payment-Version, X-Payment-Network, X-Payment-Facilitator, WWW-Authenticate"
  );

  if (req.method === "OPTIONS") {
    return res.status(200).json({ ok: true });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const headers = req.headers || {};
  const body = (typeof req.body === "string" ? JSON.parse(req.body) : req.body) as { workflow?: string; events?: unknown[] };

  const result = await x402ResourceServer.handleWorkflowAnalysisRequest(headers, body);

  Object.entries(result.headers).forEach(([k, v]) => {
    res.setHeader(k, v);
  });

  return res.status(result.status).json(result.body);
}

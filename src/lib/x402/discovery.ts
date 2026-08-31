// ============================================================
// WorkFlowLeak EX — x402 Service Discovery Module (Bazaar Adapter)
// ============================================================

import { X402_SERVICES } from "./config";
import type { X402ServiceCatalogItem } from "./types";

export class X402ServiceRegistry {
  private services: Map<string, X402ServiceCatalogItem> = new Map();

  constructor() {
    X402_SERVICES.forEach((service) => {
      this.services.set(service.serviceId, service);
    });
  }

  /**
   * Discover available paid services matching query criteria.
   */
  public discoverServices(category?: string): X402ServiceCatalogItem[] {
    const all = Array.from(this.services.values());
    if (!category) return all;
    return all.filter((s) => s.governanceCategory.toLowerCase() === category.toLowerCase());
  }

  /**
   * Get specific service details by service ID.
   */
  public getService(serviceId: string): X402ServiceCatalogItem | undefined {
    return this.services.get(serviceId);
  }

  /**
   * Register new service (Bazaar discovery protocol extension).
   */
  public registerService(service: X402ServiceCatalogItem): void {
    this.services.set(service.serviceId, service);
  }
}

export const x402Discovery = new X402ServiceRegistry();

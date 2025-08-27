// frontend/src/services/wbApi.ts
const BASE = 'http://localhost:4000/api';

interface WBApiConfig {
  apiKey: string;
  supplierId?: string;
  warehouseId?: string;
  isActive?: boolean;
}

class WBApiService {
  async saveConfig(cfg: WBApiConfig): Promise<void> {
    const r = await fetch(`${BASE}/config`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cfg)
    });
    if (!r.ok) throw new Error('saveConfig failed');
  }

  async getReturns(): Promise<any[]> {
    const r = await fetch(`${BASE}/returns`);
    return r.json();
  }

  async getAllProducts(): Promise<any[]> {
    const r = await fetch(`${BASE}/all-products`, { method: 'POST' });
    return r.json();
  }

  async approveReturn(id: string): Promise<boolean> {
    const r = await fetch(`${BASE}/returns/${id}/approve`, { method: 'POST' });
    return r.ok;
  }

  async rejectReturn(id: string, reason: string): Promise<boolean> {
    const r = await fetch(`${BASE}/returns/${id}/reject`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason })
    });
    return r.ok;
  }
}

export const wbApiService = new WBApiService();
// frontend/src/hooks/useWBData.ts
import { useState, useEffect } from 'react';
import { wbApiService } from '../services/wbApi';
import { ReturnRequest, Product, Statistics, WBApiConfig } from '../types';
import { evaluateReturnRequest } from '../utils/returnRules';

export function useWBData() {
  const [returns, setReturns] = useState<ReturnRequest[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [statistics, setStatistics] = useState<Statistics>({
    totalReturns: 0,
    autoApproved: 0,
    manuallyProcessed: 0,
    rejected: 0,
    todayReturns: 0,
    processingTime: 0
  });
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState<WBApiConfig>({
    apiKey: '',
    supplierId: '',
    warehouseId: '',
    isActive: false
  });

  const loadReturns = async () => {
    if (!config.apiKey) return;
    setLoading(true);
    try {
      const data = await wbApiService.getReturns();
      setReturns(data);
      updateStatistics(data);
    } finally { setLoading(false); }
  };

  const loadProducts = async () => {
    if (!config.apiKey) return;
    setLoading(true);
    try {
      setProducts(await wbApiService.getAllProducts());
    } finally { setLoading(false); }
  };

  const updateStatistics = (data: ReturnRequest[]) => {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    setStatistics({
      totalReturns: data.length,
      autoApproved: data.filter(r => r.autoProcessed && r.status === 'approved').length,
      manuallyProcessed: data.filter(r => !r.autoProcessed && r.status === 'approved').length,
      rejected: data.filter(r => r.status === 'rejected').length,
      todayReturns: data.filter(r => r.requestDate >= today).length,
      processingTime: 15.5
    });
  };

  const updateConfig = async (cfg: WBApiConfig) => {
    setConfig(cfg);
    await wbApiService.saveConfig(cfg);
    if (cfg.apiKey) { loadProducts(); loadReturns(); }
  };

  const processAutoApproval = async () => {
    const pending = returns.filter(r => r.status === 'pending');
    const updated = [...returns];
    for (const r of pending) {
      const prod = products.find(p => p.articul === r.articul);
      if (!prod?.isAutoApprove) continue;
      const d = evaluateReturnRequest(r);
      const ok = d.action === 'approve'
        ? await wbApiService.approveReturn(r.id)
        : await wbApiService.rejectReturn(r.id, d.reason || '');
      if (ok) {
        const idx = updated.findIndex(i => i.id === r.id);
        updated[idx] = { ...updated[idx], status: d.action === 'approve' ? 'approved' : 'rejected', processedDate: new Date(), autoProcessed: true, rejectionReason: d.reason };
      }
    }
    setReturns(updated); updateStatistics(updated);
  };

  const toggleProductAutoApprove = (id: string) =>
    setProducts(p => p.map(i => i.id === id ? { ...i, isAutoApprove: !i.isAutoApprove } : i));

  useEffect(() => {
    if (!config.isActive || !config.apiKey) return;
    loadProducts(); loadReturns();
    const i = setInterval(() => { loadProducts(); loadReturns(); processAutoApproval(); }, 30_000);
    return () => clearInterval(i);
  }, [config.isActive, config.apiKey]);

  return {
    returns,
    products,
    statistics,
    loading,
    config,
    updateConfig,
    loadReturns,
    loadProducts,
    processAutoApproval,
    toggleProductAutoApprove
  };
}
export interface WBApiConfig {
  apiKey: string;
  supplierId: string;
  warehouseId: string;
  isActive: boolean;
}

export interface Product {
  id: string;
  articul: string;
  name: string;
  isAutoApprove: boolean;
  category: string;
  price: number;
  addedAt: Date;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  articul: string;
  productName: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'processing';
  requestDate: Date;
  purchaseDate: Date;
  processedDate?: Date;
  customerName: string;
  autoProcessed: boolean;
  rejectionReason?: string;
}

export interface ProcessingRule {
  id: string;
  name: string;
  articuls: string[];
  conditions: {
    maxReturnDays: number;
    allowedReasons: string[];
    minOrderAmount: number;
  };
  isActive: boolean;
}

export interface Statistics {
  totalReturns: number;
  autoApproved: number;
  manuallyProcessed: number;
  rejected: number;
  todayReturns: number;
  processingTime: number;
}

export interface ReturnDecision {
  action: 'approve' | 'reject' | 'manual';
  reason?: string;
}
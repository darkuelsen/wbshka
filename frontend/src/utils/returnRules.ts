import { ReturnRequest, ReturnDecision } from '../types';

const AUTO_APPROVE_REASONS = [
  'брак',
  'товар не подошел',
  'есть повреждения',
  'товар с браком',
  'не подошел размер',
  'не понравился цвет',
  'не соответствует описанию'
];

export function evaluateReturnRequest(returnRequest: ReturnRequest): ReturnDecision {
  const daysSincePurchase = getDaysSincePurchase(returnRequest.purchaseDate);
  
  if (daysSincePurchase > 10) {
    return {
      action: 'reject',
      reason: 'Превышен срок возврата (более 10 дней). Обратитесь в сервисный центр для решения вопроса.'
    };
  }

  const normalizedReason = returnRequest.reason.toLowerCase().trim();
  const isAutoApproveReason = AUTO_APPROVE_REASONS.some(reason => 
    normalizedReason.includes(reason.toLowerCase())
  );

  if (isAutoApproveReason) {
    return { action: 'approve' };
  }

  return { 
    action: 'manual',
    reason: 'Требует ручной обработки: нестандартная причина возврата'
  };
}

export function getDaysSincePurchase(purchaseDate: Date): number {
  return Math.floor(
    (new Date().getTime() - new Date(purchaseDate).getTime()) / (1000 * 60 * 60 * 24)
  );
}
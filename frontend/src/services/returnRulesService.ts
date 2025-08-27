import { ReturnRequest, ReturnDecision } from '../types';

// Причины для автоодобрения (в течение 10 дней)
const AUTO_APPROVE_REASONS = [
  'брак',
  'товар не подошел',
  'есть повреждения',
  'товар с браком',
  'не подошел размер',
  'не понравился цвет',
  'не соответствует описанию'
];

export class ReturnRulesService {
  static evaluateReturn(returnRequest: ReturnRequest): ReturnDecision {
    const daysSincePurchase = this.getDaysSincePurchase(returnRequest.purchaseDate);
    const normalizedReason = returnRequest.reason.toLowerCase().trim();

    // Правило 2: Более 10 дней - автоотказ с направлением в сервисный центр
    if (daysSincePurchase > 10) {
      return {
        action: 'reject',
        reason: 'Превышен срок возврата (более 10 дней). Обратитесь в сервисный центр для решения вопроса.'
      };
    }

    // Правило 1: Менее 10 дней - проверяем разрешенные причины
    const isAutoApproveReason = AUTO_APPROVE_REASONS.some(approvedReason =>
      normalizedReason.includes(approvedReason.toLowerCase())
    );

    if (isAutoApproveReason) {
      return { action: 'approve' };
    }

    // Другие причины требуют ручной обработки
    return {
      action: 'manual',
      reason: 'Требует ручной обработки: нестандартная причина возврата'
    };
  }

  static getDaysSincePurchase(purchaseDate: Date): number {
    return Math.floor(
      (new Date().getTime() - new Date(purchaseDate).getTime()) / (1000 * 60 * 60 * 24)
    );
  }

  static isAutoApproveReason(reason: string): boolean {
    const normalizedReason = reason.toLowerCase().trim();
    return AUTO_APPROVE_REASONS.some(approvedReason =>
      normalizedReason.includes(approvedReason.toLowerCase())
    );
  }
}
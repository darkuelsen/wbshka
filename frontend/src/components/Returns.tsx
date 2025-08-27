import React, { useState } from 'react';
import { RefreshCw, Filter, CheckCircle, Clock, AlertCircle, User } from 'lucide-react';
import { ReturnRequest } from '../types';
import { getDaysSincePurchase } from '../utils/returnRules';

interface ReturnsProps {
  returns: ReturnRequest[];
  loading: boolean;
  onRefresh: () => void;
  onProcessAutoApproval: () => void;
}

export function Returns({ returns, loading, onRefresh, onProcessAutoApproval }: ReturnsProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('date');

  const filteredReturns = returns
    .filter(ret => statusFilter === 'all' || ret.status === statusFilter)
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.requestDate).getTime() - new Date(a.requestDate).getTime();
        case 'articul':
          return a.articul.localeCompare(b.articul);
        case 'status':
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'processing':
        return <AlertCircle className="h-4 w-4 text-blue-500" />;
      case 'rejected':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved':
        return 'Одобрен';
      case 'pending':
        return 'Ожидает';
      case 'processing':
        return 'Обработка';
      case 'rejected':
        return 'Отклонен';
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'processing':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Возвраты</h1>
          <p className="text-gray-600">Управление заявками на возврат товаров</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={onProcessAutoApproval}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
            <CheckCircle className="h-4 w-4" />
            <span>Автоодобрение</span>
          </button>
          <button
            onClick={onRefresh}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Обновить</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Фильтры:</span>
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">Все статусы</option>
            <option value="pending">Ожидает</option>
            <option value="processing">Обработка</option>
            <option value="approved">Одобрен</option>
            <option value="rejected">Отклонен</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="date">По дате</option>
            <option value="articul">По артикулу</option>
            <option value="status">По статусу</option>
          </select>

          <div className="text-sm text-gray-500">
            Найдено: {filteredReturns.length} из {returns.length}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="h-6 w-6 animate-spin text-blue-500 mr-3" />
            <span className="text-gray-600">Загрузка возвратов...</span>
          </div>
        ) : filteredReturns.length === 0 ? (
          <div className="text-center py-12">
            <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Возвратов не найдено</h3>
            <p className="text-gray-500">Попробуйте изменить фильтры или обновить данные</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Заказ / Товар
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Клиент
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Причина
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Дни с покупки
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Статус
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Дата подачи
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Обработка
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredReturns.map((returnItem) => {
                  const daysSincePurchase = getDaysSincePurchase(returnItem.purchaseDate);
                  const daysColor = daysSincePurchase > 10 ? 'text-red-600' : 'text-green-600';
                  
                  return (
                    <tr key={returnItem.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {returnItem.orderId}
                          </div>
                          <div className="text-sm text-gray-500">
                            {returnItem.articul} - {returnItem.productName}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <User className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-900">{returnItem.customerName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{returnItem.reason}</span>
                        {returnItem.rejectionReason && (
                          <div className="text-xs text-red-500 mt-1">
                            {returnItem.rejectionReason}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-sm font-medium ${daysColor}`}>
                          {daysSincePurchase} дн.
                        </span>
                        <div className="text-xs text-gray-500">
                          {new Date(returnItem.purchaseDate).toLocaleDateString('ru-RU')}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(returnItem.status)}`}>
                          {getStatusIcon(returnItem.status)}
                          <span className="ml-1">{getStatusText(returnItem.status)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">
                          {new Date(returnItem.requestDate).toLocaleString('ru-RU')}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          {returnItem.autoProcessed ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Автоматически
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-50 text-gray-700 border border-gray-200">
                              <User className="h-3 w-3 mr-1" />
                              Вручную
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start">
          <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-3" />
          <div>
            <h4 className="text-sm font-medium text-blue-900 mb-1">
              Правила автоодобрения
            </h4>
            <p className="text-sm text-blue-700">
              ≤10 дней: брак, не подошел размер, повреждения, не понравился цвет → автоодобрение<br/>
              {'>'}10 дней: автоматический отказ с направлением в сервисный центр<br/>
              Другие причины: ручная обработка
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
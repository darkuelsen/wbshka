import React from 'react';
import { Activity, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { Statistics } from '../types';

interface DashboardProps {
  statistics: Statistics;
  isActive: boolean;
}

export function Dashboard({ statistics, isActive }: DashboardProps) {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Панель управления возвратами</h1>
        <p className="text-gray-600">Мониторинг и автоматизация обработки возвратов Wildberries</p>
      </div>

      {/* Статус системы */}
      <div className="mb-6">
        <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
          isActive 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          <div className={`w-2 h-2 rounded-full mr-2 ${
            isActive ? 'bg-green-500' : 'bg-red-500'
          }`} />
          {isActive ? 'Система активна' : 'Система неактивна'}
        </div>
      </div>

      {/* Статистические карточки */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Activity className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Всего возвратов</p>
              <p className="text-2xl font-bold text-gray-900">{statistics.totalReturns}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-green-50 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Автоодобрено</p>
              <p className="text-2xl font-bold text-gray-900">{statistics.autoApproved}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-50 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Ручная обработка</p>
              <p className="text-2xl font-bold text-gray-900">{statistics.manuallyProcessed}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-red-50 rounded-lg">
              <XCircle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Отклонено</p>
              <p className="text-2xl font-bold text-gray-900">{statistics.rejected}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-purple-50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Сегодня</p>
              <p className="text-2xl font-bold text-gray-900">{statistics.todayReturns}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Дополнительная аналитика */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Эффективность автоматизации</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Автоматически обработано</span>
              <span className="font-semibold text-green-600">
                {statistics.totalReturns > 0 ? Math.round((statistics.autoApproved / statistics.totalReturns) * 100) : 0}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Среднее время обработки</span>
              <span className="font-semibold text-blue-600">{statistics.processingTime} мин</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Экономия времени</span>
              <span className="font-semibold text-purple-600">
                {Math.round(statistics.autoApproved * statistics.processingTime)} мин/день
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Тенденции обработки</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Успешность автоодобрения</span>
              <span className="font-semibold text-green-600">94%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Средняя оценка клиентов</span>
              <span className="font-semibold text-yellow-600">4.7/5</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Повторные возвраты</span>
              <span className="font-semibold text-red-600">3%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
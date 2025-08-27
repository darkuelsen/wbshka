import React, { useState } from 'react';
import { Save, Key, Server, Warehouse, AlertCircle, CheckCircle } from 'lucide-react';
import { WBApiConfig } from '../types';

interface SettingsProps {
  config: WBApiConfig;
  onUpdateConfig: (config: WBApiConfig) => void;
}

export function Settings({ config, onUpdateConfig }: SettingsProps) {
  const [formData, setFormData] = useState<WBApiConfig>(config);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    // Симуляция сохранения
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onUpdateConfig(formData);
    setSaving(false);
    setSaved(true);
    
    setTimeout(() => setSaved(false), 3000);
  };

  const handleChange = (field: keyof WBApiConfig, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isValidConfig = formData.apiKey && formData.supplierId && formData.warehouseId;

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Настройки</h1>
        <p className="text-gray-600">Конфигурация подключения к API Wildberries</p>
      </div>

      <div className="max-w-2xl">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-6">
          <div className="space-y-6">
            {/* API Key */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Key className="h-4 w-4 mr-2" />
                API ключ Wildberries
              </label>
              <input
                type="password"
                value={formData.apiKey}
                onChange={(e) => handleChange('apiKey', e.target.value)}
                placeholder="Введите API ключ..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="mt-1 text-xs text-gray-500">
                Получите API ключ в личном кабинете Wildberries в разделе "Настройки" → "Доступ к API"
              </p>
            </div>

            {/* Supplier ID */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Server className="h-4 w-4 mr-2" />
                ID поставщика
              </label>
              <input
                type="text"
                value={formData.supplierId}
                onChange={(e) => handleChange('supplierId', e.target.value)}
                placeholder="Введите ID поставщика..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="mt-1 text-xs text-gray-500">
                ID вашей организации в системе Wildberries
              </p>
            </div>

            {/* Warehouse ID */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Warehouse className="h-4 w-4 mr-2" />
                ID склада
              </label>
              <input
                type="text"
                value={formData.warehouseId}
                onChange={(e) => handleChange('warehouseId', e.target.value)}
                placeholder="Введите ID склада..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="mt-1 text-xs text-gray-500">
                ID склада для обработки возвратов
              </p>
            </div>

            {/* Activation Toggle */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h4 className="text-sm font-medium text-gray-900">Автоматическая обработка</h4>
                <p className="text-sm text-gray-500">
                  Включить автоматическое одобрение возвратов
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleChange('isActive', !formData.isActive)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  formData.isActive ? 'bg-green-500' : 'bg-gray-300'
                }`}
                disabled={!isValidConfig}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    formData.isActive ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Status Messages */}
          {!isValidConfig && (
            <div className="mt-6 flex items-center p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <AlertCircle className="h-5 w-5 text-yellow-500 mr-3" />
              <p className="text-sm text-yellow-700">
                Заполните все обязательные поля для активации системы
              </p>
            </div>
          )}

          {saved && (
            <div className="mt-6 flex items-center p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
              <p className="text-sm text-green-700">
                Настройки успешно сохранены
              </p>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={saving || !isValidConfig}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Сохранение...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Сохранить настройки</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Help Section */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">
            Помощь по настройке
          </h4>
          <div className="text-sm text-blue-700 space-y-2">
            <p>
              <strong>1. Получение API ключа:</strong> Войдите в личный кабинет Wildberries, 
              перейдите в раздел "Настройки\" → "Доступ к API\" и создайте новый ключ с правами на работу с возвратами.
            </p>
            <p>
              <strong>2. ID поставщика:</strong> Найдите в разделе "Аналитика" → "Продажи" 
              или обратитесь в службу поддержки Wildberries.
            </p>
            <p>
              <strong>3. ID склада:</strong> Указан в договоре с Wildberries или в разделе 
              "Поставки\" → "Склады\" в личном кабинете.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
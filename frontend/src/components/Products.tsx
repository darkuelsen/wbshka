import React, { useState } from 'react';
import { Package, Settings, Search } from 'lucide-react';
import { Product } from '../types';

interface ProductsProps {
  products: Product[];
  loading: boolean;
  onToggleAutoApprove: (productId: string) => void;
  onRefresh: () => void;
}

export function Products({ products, loading, onToggleAutoApprove, onRefresh }: ProductsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.articul.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];
  const autoApproveCount = products.filter(p => p.isAutoApprove).length;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Товары</h1>
          <p className="text-gray-600">
            Управление настройками автоодобрения для товаров
          </p>
          <div className="mt-2 text-sm text-blue-600">
            Автоодобрение включено для {autoApproveCount} из {products.length} товаров
          </div>
        </div>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
        >
          <Package className="h-4 w-4" />
          <span>Обновить</span>
        </button>
      </div>

      {/* Поиск и фильтры */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по названию или артикулу..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'Все категории' : category}
              </option>
            ))}
          </select>

          <div className="text-sm text-gray-500">
            Показано: {filteredProducts.length} из {products.length}
          </div>
        </div>
      </div>

      {/* Список товаров */}
      <div className="bg-white rounded-xl shadow-sm border">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Package className="h-6 w-6 animate-pulse text-blue-500 mr-3" />
            <span className="text-gray-600">Загрузка товаров...</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Товары не найдены</h3>
            <p className="text-gray-500">Попробуйте изменить поисковый запрос или фильтры</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredProducts.map((product) => (
              <div key={product.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-50 rounded-lg">
                        <Package className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900">{product.name}</h3>
                        <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500">
                          <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                            {product.articul}
                          </span>
                          <span>{product.category}</span>
                          <span className="font-semibold text-green-600">
                            {product.price.toLocaleString('ru-RU')} ₽
                          </span>
                          <span>
                            Добавлен: {new Date(product.addedAt).toLocaleDateString('ru-RU')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        Автоодобрение возвратов
                      </div>
                      <div className={`text-sm ${product.isAutoApprove ? 'text-green-600' : 'text-gray-500'}`}>
                        {product.isAutoApprove ? 'Включено' : 'Выключено'}
                      </div>
                    </div>
                    
                    <button
                      onClick={() => onToggleAutoApprove(product.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        product.isAutoApprove ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          product.isAutoApprove ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Инструкция */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start">
          <Settings className="h-5 w-5 text-blue-500 mt-0.5 mr-3" />
          <div>
            <h4 className="text-sm font-medium text-blue-900 mb-1">
              Как работает автоодобрение
            </h4>
            <p className="text-sm text-blue-700">
              Товары с включенным автоодобрением будут автоматически одобряться при поступлении заявок на возврат. 
              Система проверяет заявки каждые 30 секунд и обрабатывает их согласно настроенным правилам.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
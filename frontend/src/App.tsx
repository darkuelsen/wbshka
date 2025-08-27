import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Returns } from './components/Returns';
import { Products } from './components/Products';
import { Settings } from './components/Settings';
import { useWBData } from './hooks/useWBData';
import { WBApiConfig } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  const {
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
  } = useWBData();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            statistics={statistics} 
            isActive={config.isActive && !!config.apiKey}
          />
        );
      case 'returns':
        return (
          <Returns 
            returns={returns}
            loading={loading}
            onRefresh={loadReturns}
            onProcessAutoApproval={processAutoApproval}
          />
        );
      case 'products':
        return (
          <Products 
            products={products}
            loading={loading}
            onToggleAutoApprove={toggleProductAutoApprove}
            onRefresh={loadProducts}
          />
        );
      case 'settings':
        return (
          <Settings 
            config={config}
            onUpdateConfig={updateConfig}
          />
        );
      default:
        return <Dashboard statistics={statistics} isActive={config.isActive && !!config.apiKey} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        isActive={config.isActive && !!config.apiKey}
      />
      
      <main className="flex-1 overflow-auto">
        <div className="min-h-screen">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardFilters from './components/DashboardFilters';
import CustomerDashboard from './dashboards/CustomerDashboard';
import PosDashboard from './dashboards/PosDashboard';
import EcommerceDashboard from './dashboards/EcommerceDashboard';
import AdvancedDashboard from './dashboards/AdvancedDashboard';
import { DashboardTab, CustomDashboard, DashboardFiltersState } from './types';
import CreateDashboardModal from './components/CreateDashboardModal';
import CeoDashboard from './dashboards/CeoDashboard';
import CrmLeadsDashboard from './dashboards/CrmLeadsDashboard';
import { templateComponentMap, dashboardTemplates } from './dashboardTemplates';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DashboardTab | string>(DashboardTab.CEOReport);
  const [customDashboards, setCustomDashboards] = useState<CustomDashboard[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [autoRefreshInterval, setAutoRefreshInterval] = useState(0); // 0 means off, value is in seconds
  
  // Global filters for static dashboards
  const [globalFilters, setGlobalFilters] = useState<DashboardFiltersState>(dashboardTemplates[0].defaultFilters);

  const handleCreateDashboard = (data: Omit<CustomDashboard, 'id'>) => {
    const newDashboard: CustomDashboard = {
      id: `custom-${Date.now()}`,
      ...data,
    };
    setCustomDashboards([...customDashboards, newDashboard]);
    setIsModalOpen(false);
    setActiveTab(newDashboard.id);
  };

  const handleCustomDashboardFilterChange = (dashboardId: string, newFilters: DashboardFiltersState) => {
    setCustomDashboards(prevDashboards =>
        prevDashboards.map(d =>
            d.id === dashboardId ? { ...d, filters: newFilters } : d
        )
    );
  };

  const handleRefreshData = useCallback(() => {
    if (isRefreshing) return;
    console.log('Refreshing data...');
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      console.log('Data refreshed!');
    }, 1500);
  }, [isRefreshing]);

  useEffect(() => {
    if (autoRefreshInterval > 0) {
      const intervalId = setInterval(() => {
        handleRefreshData();
      }, autoRefreshInterval * 1000);
      
      return () => clearInterval(intervalId);
    }
  }, [autoRefreshInterval, handleRefreshData]);

  const isStaticTab = Object.values(DashboardTab).includes(activeTab as DashboardTab);

  const renderDashboard = () => {
    if (isStaticTab) {
        switch (activeTab) {
          case DashboardTab.CEOReport:
            return <CeoDashboard filters={globalFilters} />;
          case DashboardTab.Customer:
            return <CustomerDashboard filters={globalFilters} />;
          case DashboardTab.POS:
            return <PosDashboard filters={globalFilters} />;
          case DashboardTab.Ecommerce:
            return <EcommerceDashboard filters={globalFilters} />;
          case DashboardTab.CrmLeads:
            return <CrmLeadsDashboard filters={globalFilters} />;
          case DashboardTab.Advanced:
            return <AdvancedDashboard filters={globalFilters} />;
          default:
            return <CeoDashboard filters={globalFilters} />;
        }
    }
    
    const customDashboard = customDashboards.find(d => d.id === activeTab);
    if (customDashboard) {
      const template = dashboardTemplates.find(t => t.id === customDashboard.templateId);
      const TemplateComponent = templateComponentMap[customDashboard.templateId as keyof typeof templateComponentMap];
      
      if (TemplateComponent && template) {
        return (
            <TemplateComponent
                isCustom
                filters={customDashboard.filters}
                onFiltersChange={(newFilters) => handleCustomDashboardFilterChange(customDashboard.id, newFilters)}
                filterConfig={template.filterConfig}
                customTitle={customDashboard.name}
            />
        );
      }
    }

    return <CeoDashboard filters={globalFilters} />;
  };

  return (
    <div className="flex h-screen bg-background font-sans text-text-primary">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        customDashboards={customDashboards}
        onNewDashboardClick={() => setIsModalOpen(true)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          isRefreshing={isRefreshing}
          onRefresh={handleRefreshData}
          autoRefreshInterval={autoRefreshInterval}
          onIntervalChange={setAutoRefreshInterval}
        />
        <main className="relative flex-1 overflow-x-hidden overflow-y-auto p-6">
          {isRefreshing && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-10">
              <div className="flex items-center space-x-3 text-brand-primary">
                <svg className="animate-spin h-8 w-8 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="text-lg font-semibold">Refreshing data...</span>
              </div>
            </div>
          )}
          {isStaticTab && (
            <DashboardFilters 
              filters={globalFilters}
              onFiltersChange={setGlobalFilters}
              config={dashboardTemplates.find(t => t.id === activeTab)?.filterConfig}
            />
          )}
          <div className="mt-6">
            {renderDashboard()}
          </div>
        </main>
      </div>
      {isModalOpen && (
        <CreateDashboardModal 
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateDashboard}
        />
      )}
    </div>
  );
};

export default App;
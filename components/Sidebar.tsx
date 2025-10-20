import React from 'react';
import { DashboardTab, CustomDashboard } from '../types';
import { CEOReportIcon, CustomerIcon, PosIcon, EcommerceIcon, AdvancedIcon, PlusIcon, GridIcon, CrmIcon } from './icons';

interface SidebarProps {
  activeTab: DashboardTab | string;
  setActiveTab: (tab: DashboardTab | string) => void;
  customDashboards: CustomDashboard[];
  onNewDashboardClick: () => void;
}

const navItems = [
  { tab: DashboardTab.CEOReport, icon: CEOReportIcon, label: 'CEO Report' },
  { tab: DashboardTab.Customer, icon: CustomerIcon, label: 'Customer' },
  { tab: DashboardTab.POS, icon: PosIcon, label: 'POS' },
  { tab: DashboardTab.Ecommerce, icon: EcommerceIcon, label: 'E-commerce' },
  { tab: DashboardTab.CrmLeads, icon: CrmIcon, label: 'CRM & Leads'},
  { tab: DashboardTab.Advanced, icon: AdvancedIcon, label: 'Advanced' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, customDashboards, onNewDashboardClick }) => {
  return (
    <div className="w-20 lg:w-64 bg-card border-r border-slate-200 flex flex-col">
      <div className="flex items-center justify-center lg:justify-start lg:px-6 h-20 border-b border-slate-200">
        <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center text-white font-bold text-xl">B</div>
        <h1 className="hidden lg:block ml-3 text-2xl font-bold text-brand-primary">B2BMerx</h1>
      </div>
      <nav className="flex-1 px-2 lg:px-4 py-4 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.tab;
          return (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`flex items-center justify-center lg:justify-start w-full p-3 my-1 rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-brand-primary text-white shadow-lg'
                  : 'text-text-secondary hover:bg-slate-100 hover:text-brand-primary'
              }`}
            >
              <item.icon className="h-6 w-6" />
              <span className="hidden lg:block ml-4 font-medium">{item.label}</span>
            </button>
          );
        })}

        {customDashboards.length > 0 && <hr className="my-4 border-slate-200" />}

        {customDashboards.map((dashboard) => {
            const isActive = activeTab === dashboard.id;
            return (
                <button
                key={dashboard.id}
                onClick={() => setActiveTab(dashboard.id)}
                className={`flex items-center justify-center lg:justify-start w-full p-3 my-1 rounded-lg transition-colors duration-200 ${
                    isActive
                    ? 'bg-brand-primary text-white shadow-lg'
                    : 'text-text-secondary hover:bg-slate-100 hover:text-brand-primary'
                }`}
                >
                <GridIcon className="h-6 w-6" />
                <span className="hidden lg:block ml-4 font-medium truncate">{dashboard.name}</span>
                </button>
            );
        })}

      </nav>
      
      <div className="px-2 lg:px-4 py-4 border-t border-slate-200">
        <button
            onClick={onNewDashboardClick}
            className="flex items-center justify-center lg:justify-start w-full p-3 rounded-lg transition-colors duration-200 text-text-secondary hover:bg-slate-100 hover:text-brand-primary"
        >
            <PlusIcon className="h-6 w-6" />
            <span className="hidden lg:block ml-4 font-medium">New Dashboard</span>
        </button>
      </div>

      <div className="px-4 py-6 border-t border-slate-200">
        <div className="flex items-center justify-center lg:justify-start">
            <img className="h-10 w-10 rounded-full" src="https://picsum.photos/100" alt="User" />
            <div className="hidden lg:block ml-3">
                <p className="text-sm font-semibold text-text-primary">Admin User</p>
                <p className="text-xs text-text-secondary">admin@b2bmerx.com</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
import { DashboardTab, DashboardTemplate, DashboardFiltersState } from './types';
import { CEOReportIcon, CustomerIcon, PosIcon, EcommerceIcon, AdvancedIcon, CrmIcon } from './components/icons';
import CeoDashboard from './dashboards/CeoDashboard';
import CustomerDashboard from './dashboards/CustomerDashboard';
import PosDashboard from './dashboards/PosDashboard';
import EcommerceDashboard from './dashboards/EcommerceDashboard';
import AdvancedDashboard from './dashboards/AdvancedDashboard';
import CrmLeadsDashboard from './dashboards/CrmLeadsDashboard';

// FIX: Explicitly type `commonDefaultFilters` to ensure type safety.
const commonDefaultFilters: DashboardFiltersState = {
    period: { type: 'preset', value: 'last30days' },
    branch: 'All Branches',
    channel: 'All Channels',
    area: 'All Areas',
    includeDefaultCustomers: true,
    pos: [],
    salesTeam: 'All Teams',
    leadSource: 'All Sources',
};

export const dashboardTemplates: DashboardTemplate[] = [
  {
    id: DashboardTab.CEOReport,
    name: 'CEO Report Template',
    description: 'High-level overview of all business metrics.',
    icon: CEOReportIcon,
    filterConfig: {
        period: 'required',
        branch: 'shown',
        channel: 'shown',
        area: 'hidden',
        includeDefaultCustomers: 'hidden',
        pos: 'hidden',
        salesTeam: 'hidden',
        leadSource: 'hidden',
    },
    defaultFilters: commonDefaultFilters,
  },
  {
    id: DashboardTab.Customer,
    name: 'Customer Insights Template',
    description: 'Deep dive into customer behavior and segmentation.',
    icon: CustomerIcon,
    filterConfig: {
        period: 'shown',
        branch: 'shown',
        channel: 'hidden',
        area: 'shown',
        includeDefaultCustomers: 'shown',
        pos: 'hidden',
        salesTeam: 'hidden',
        leadSource: 'hidden',
    },
    defaultFilters: commonDefaultFilters,
  },
  {
    id: DashboardTab.POS,
    name: 'Point of Sale Analytics',
    description: 'Analyze in-store transactions and performance.',
    icon: PosIcon,
    filterConfig: {
        period: 'required',
        branch: 'required',
        channel: 'shown',
        area: 'hidden',
        includeDefaultCustomers: 'shown',
        pos: 'shown',
        salesTeam: 'hidden',
        leadSource: 'hidden',
    },
    defaultFilters: { ...commonDefaultFilters, channel: 'POS - Downtown' },
  },
  {
    id: DashboardTab.Ecommerce,
    name: 'E-commerce & Sales Performance',
    description: 'Track online sales, conversions, and products.',
    icon: EcommerceIcon,
    filterConfig: {
        period: 'required',
        branch: 'hidden',
        channel: 'required',
        area: 'hidden',
        includeDefaultCustomers: 'shown',
        pos: 'hidden',
        salesTeam: 'shown',
        leadSource: 'hidden',
    },
    defaultFilters: { ...commonDefaultFilters, channel: 'Online Store' },
  },
  {
    id: DashboardTab.CrmLeads,
    name: 'CRM Leads & Opportunities',
    description: 'Track leads, funnel conversion, and sales team performance.',
    icon: CrmIcon,
    filterConfig: {
        period: 'required',
        branch: 'shown',
        channel: 'shown',
        area: 'shown',
        includeDefaultCustomers: 'hidden',
        pos: 'hidden',
        salesTeam: 'shown',
        leadSource: 'shown',
    },
    defaultFilters: commonDefaultFilters,
  },
  {
    id: DashboardTab.Advanced,
    name: 'Advanced Analytics & AI',
    description: 'Forecasts and AI-powered insights for strategic planning.',
    icon: AdvancedIcon,
    filterConfig: {
        period: 'required',
        branch: 'hidden',
        channel: 'hidden',
        area: 'hidden',
        includeDefaultCustomers: 'hidden',
        pos: 'hidden',
        salesTeam: 'hidden',
        leadSource: 'hidden',
    },
    defaultFilters: commonDefaultFilters,
  },
];

export const templateComponentMap = {
    [DashboardTab.CEOReport]: CeoDashboard,
    [DashboardTab.Customer]: CustomerDashboard,
    [DashboardTab.POS]: PosDashboard,
    [DashboardTab.Ecommerce]: EcommerceDashboard,
    [DashboardTab.CrmLeads]: CrmLeadsDashboard,
    [DashboardTab.Advanced]: AdvancedDashboard,
};
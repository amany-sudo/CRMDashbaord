// types.ts
import React from 'react';

export enum DashboardTab {
  CEOReport = 'CEO Report',
  Customer = 'Customer',
  POS = 'POS',
  Ecommerce = 'E-commerce & Sales',
  CrmLeads = 'CRM Leads & Opportunities',
  Advanced = 'Advanced Analytics',
}

export interface KpiData {
  title: string;
  value: string;
  change?: string;
  changeType?: 'increase' | 'decrease';
  icon: React.ReactElement<{ className?: string }>;
}

export interface ChartData {
  name: string;
  [key: string]: string | number;
}

export interface TableRow {
    [key: string]: string | number | React.ReactNode;
}

export type FilterVisibility = 'shown' | 'required' | 'hidden';

export interface Period {
    type: 'preset' | 'custom';
    value: string; // e.g., 'last7days', 'last30days'
    from?: string;
    to?: string;
}

export interface DashboardFiltersState {
  period: Period;
  branch: string;
  channel: string;
  area: string;
  includeDefaultCustomers: boolean;
  pos: string[];
  salesTeam: string;
  leadSource: string;
}

export interface DashboardTemplate {
  id: DashboardTab | string;
  name: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  filterConfig: {
    period: FilterVisibility;
    branch: FilterVisibility;
    channel: FilterVisibility;
    area: FilterVisibility;
    includeDefaultCustomers: FilterVisibility;
    pos: FilterVisibility;
    salesTeam: FilterVisibility;
    leadSource: FilterVisibility;
  };
  defaultFilters: DashboardFiltersState;
}

export interface CustomDashboard {
  id: string;
  name: string;
  templateId: DashboardTab | string;
  filters: DashboardFiltersState;
}

export interface ProductDetails {
  id: string;
  name: string;
  sku: string;
  stock: number;
  price: number;
  salesHistory: { month: string; units: number }[];
}
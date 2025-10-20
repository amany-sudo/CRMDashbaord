import React, { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell } from 'recharts';
import ChartCard from '../components/ChartCard';
import KpiCard from '../components/KpiCard';
import { posKpis, posProductHeatmapData, posRefundsData, posProfitabilityByBranchData, posLoyaltyData, cashierData } from '../constants';
import DataTable from '../components/DataTable';
import HeatmapTable from '../components/HeatmapTable';
import DataViewContainer from '../components/DataViewContainer';
import LazyLoadWidget from '../components/LazyLoadWidget';
import { DashboardFiltersState, DashboardTemplate } from '../types';
import DashboardFilters from '../components/DashboardFilters';

interface PosDashboardProps {
    filters: DashboardFiltersState;
    isCustom?: boolean;
    onFiltersChange?: (filters: DashboardFiltersState) => void;
    filterConfig?: DashboardTemplate['filterConfig'];
    customTitle?: string;
}

const PosDashboard: React.FC<PosDashboardProps> = ({ filters, isCustom, onFiltersChange, filterConfig, customTitle }) => {
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  const { includeDefaultCustomers, pos } = filters;

  const filteredLoyaltyData = useMemo(() => {
    return includeDefaultCustomers ? posLoyaltyData : posLoyaltyData.filter(c => c.type === 'Named');
  }, [includeDefaultCustomers]);

  const filteredRefundsData = useMemo(() => {
    if (!pos || pos.length === 0) return posRefundsData;
    return posRefundsData.filter(r => pos.includes(r.pos));
  }, [pos]);

  const filteredCashierData = useMemo(() => {
    if (!pos || pos.length === 0) return cashierData;
    return cashierData.filter(c => pos.includes(c.pos));
  }, [pos]);


  return (
    <div className="space-y-6">
      {isCustom && (
          <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">{customTitle}</h2>
              <DashboardFilters isEmbedded filters={filters} onFiltersChange={onFiltersChange!} config={filterConfig} />
          </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {posKpis.map((kpi) => (
           <KpiCard key={kpi.title} {...kpi} />
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LazyLoadWidget eager>
            <HeatmapTable 
                title="POS Product Performance Heatmap"
                data={posProductHeatmapData}
                rowHeader="category"
                columnHeaders={['8am-11am', '11am-2pm', '2pm-5pm', '5pm-8pm']}
            />
        </LazyLoadWidget>
        <LazyLoadWidget eager>
            <DataViewContainer
            title="Profitability Analysis"
            isPrecomputed
            tableContent={
                <DataTable
                    title="Profitability by Branch"
                    isEmbedded
                    headers={['Branch', 'Sales', 'Cost', 'Margin (%)']}
                    data={posProfitabilityByBranchData.map(d => ({ branch: d.name, sales: `$${d.sales.toLocaleString()}`, cost: `$${d.cost.toLocaleString()}`, 'margin(%)': d.margin.toFixed(1) }))}
                />
            }
            chartContent={
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={[
                            { name: 'Coffee', profit: 60, sales: 100 },
                            { name: 'Pastries', profit: 45, sales: 70 },
                            { name: 'Merch', profit: 30, sales: 50 },
                            { name: 'Sandwiches', profit: 25, sales: 60 },
                        ]} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" unit="%" />
                        <YAxis type="category" dataKey="name" width={80} />
                        <Tooltip formatter={(value) => `${value}%`} />
                        <Legend />
                        <Bar dataKey="profit" name="Profit Margin by Category" fill="#10b981" />
                    </BarChart>
                </ResponsiveContainer>
            }
            kanbanContent={
                <ResponsiveContainer width="100%" height="100%">
                <BarChart data={posProfitabilityByBranchData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis tickFormatter={(value) => `${value}%`} unit="%" />
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Legend />
                    <Bar dataKey="margin" name="Profit Margin by Branch" fill="#8884d8" />
                </BarChart>
                </ResponsiveContainer>
            }
            />
        </LazyLoadWidget>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <LazyLoadWidget>
            <DataTable
                title="Refunds & Voids Analytics"
                headers={['ID', 'Branch', 'Cashier', 'Value', 'Reason']}
                data={filteredRefundsData}
            />
        </LazyLoadWidget>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LazyLoadWidget>
            <DataTable
            title="Cashier Summary"
            headers={['Cashier', 'Branch', 'Transactions', 'Avg Sale', 'Refunds']}
            data={filteredCashierData}
            />
        </LazyLoadWidget>
        <LazyLoadWidget>
            <DataTable
                title="Loyalty Program Members"
                headers={['Customer', 'Type', 'Join Date', 'Tier', 'Points', 'Total Spent']}
                data={filteredLoyaltyData.map(d => ({...d, totalspent: `$${d.totalspent.toLocaleString()}`}))}
            />
        </LazyLoadWidget>
      </div>
    </div>
  );
};

export default PosDashboard;
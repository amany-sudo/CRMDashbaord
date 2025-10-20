import React, { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Pie, PieChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import KpiCard from '../components/KpiCard';
import { crmKpis, leadCreationTrendData, leadBySourceData, leadFunnelData, revenueBySourceData, lostLeadsByReasonData, topLeadSourcesData } from '../constants';
import DataViewContainer from '../components/DataViewContainer';
import DataTable from '../components/DataTable';
import LazyLoadWidget from '../components/LazyLoadWidget';
import FunnelChart from '../components/FunnelChart';
import { DashboardFiltersState, DashboardTemplate } from '../types';
import DashboardFilters from '../components/DashboardFilters';
import ChartCard from '../components/ChartCard';
import { TrendDownIcon, TrendUpIcon } from '../components/icons';

const SummaryCard: React.FC<{
    title: string;
    currentValue: string;
    lastYearValue?: string;
    compareMode: boolean;
}> = ({ title, currentValue, lastYearValue, compareMode }) => {
    const parseValue = (value: string | undefined): number => {
        if (!value) return 0;
        return parseFloat(value.replace(/[^0-9.,% days$M]+/g, ''));
    };

    const currentNumeric = parseValue(currentValue);
    const lastNumeric = parseValue(lastYearValue);
    
    let changePercentage: number | null = null;
    if (lastNumeric !== 0 && lastYearValue) {
        changePercentage = ((currentNumeric - lastNumeric) / Math.abs(lastNumeric)) * 100;
    }
    const changeType = changePercentage === null ? undefined : (changePercentage >= 0 ? 'increase' : 'decrease');
    const isIncrease = changeType === 'increase';

    if (compareMode) {
        return (
            <div className="bg-card p-4 rounded-xl shadow-sm border border-slate-200 h-full">
                <p className="text-sm font-medium text-text-secondary truncate">{title}</p>
                <div className="grid grid-cols-2 gap-x-2 mt-2">
                    <div>
                        <p className="text-xs text-text-secondary">This Year</p>
                        <p className="text-xl font-bold text-text-primary truncate">{currentValue}</p>
                    </div>
                    <div>
                        <p className="text-xs text-text-secondary">Last Year</p>
                        <p className="text-xl font-bold text-slate-500 truncate">{lastYearValue || 'N/A'}</p>
                    </div>
                </div>
                {changePercentage !== null && (
                     <div className="flex items-center mt-2">
                        <span className={`flex items-center text-sm font-semibold ${isIncrease ? 'text-green-500' : 'text-red-500'}`}>
                            {isIncrease ? <TrendUpIcon className="w-4 h-4 mr-1" /> : <TrendDownIcon className="w-4 h-4 mr-1" />}
                            {changePercentage.toFixed(1)}%
                        </span>
                    </div>
                )}
            </div>
        );
    }

    return <KpiCard title={title} value={currentValue} change={crmKpis.find(k => k.title === title)?.change} changeType={crmKpis.find(k => k.title === title)?.changeType} icon={crmKpis.find(k => k.title === title)!.icon} />;
};

interface CrmLeadsDashboardProps {
    filters: DashboardFiltersState;
    isCustom?: boolean;
    onFiltersChange?: (filters: DashboardFiltersState) => void;
    filterConfig?: DashboardTemplate['filterConfig'];
    customTitle?: string;
}

const CrmLeadsDashboard: React.FC<CrmLeadsDashboardProps> = ({ filters, isCustom, onFiltersChange, filterConfig, customTitle }) => {
    const [compareYear, setCompareYear] = useState(true);
    const COLORS = ['#244293', '#10b981', '#3b82f6', '#f97316', '#8b5cf6'];

    const kpiDataWithYoY = crmKpis.map(kpi => ({
        ...kpi,
        lastYearValue: `~${(parseFloat(kpi.value.replace(/[^0-9.]/g, '')) * 0.9).toFixed(0)}${kpi.value.includes('%') ? '%' : kpi.value.includes('days') ? ' days' : ''}`
    }));

    return (
        <div className="space-y-6">
             {isCustom ? (
                <div>
                    <h2 className="text-2xl font-bold text-text-primary mb-2">{customTitle}</h2>
                    <DashboardFilters isEmbedded filters={filters} onFiltersChange={onFiltersChange!} config={filterConfig} />
                </div>
            ) : (
                <div className="flex flex-wrap justify-between items-center gap-4">
                    <h2 className="text-2xl font-bold text-text-primary">CRM Leads & Opportunities</h2>
                    <label htmlFor="compare-year-toggle" className="flex items-center space-x-2 cursor-pointer">
                        <span className="text-sm font-semibold text-text-secondary">Compare to Last Year</span>
                        <div className="relative">
                            <input type="checkbox" id="compare-year-toggle" className="sr-only" checked={compareYear} onChange={() => setCompareYear(!compareYear)} />
                            <div className={`block w-12 h-6 rounded-full transition-colors ${compareYear ? 'bg-brand-primary' : 'bg-slate-300'}`}></div>
                            <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${compareYear ? 'translate-x-6' : ''}`}></div>
                        </div>
                    </label>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                {kpiDataWithYoY.map(kpi => (
                    <SummaryCard key={kpi.title} title={kpi.title} currentValue={kpi.value} lastYearValue={kpi.lastYearValue} compareMode={compareYear} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LazyLoadWidget>
                    <ChartCard title="Lead Creation Trend">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={leadCreationTrendData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="This Year" stroke="#244293" strokeWidth={2} />
                                {compareYear && <Line type="monotone" dataKey="Last Year" stroke="#a0aec0" strokeDasharray="5 5" />}
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </LazyLoadWidget>
                <LazyLoadWidget>
                    <DataViewContainer
                        title="Leads by Source"
                        tableContent={<DataTable title="" isEmbedded headers={['Source', 'Leads']} data={leadBySourceData.map(d => ({ source: d.name, leads: d.leads }))} />}
                        chartContent={
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={leadBySourceData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="leads" fill="#10b981" />
                                </BarChart>
                            </ResponsiveContainer>
                        }
                    />
                </LazyLoadWidget>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <LazyLoadWidget>
                    <ChartCard title="Lead Funnel Conversion">
                        <FunnelChart data={leadFunnelData} />
                    </ChartCard>
                </LazyLoadWidget>
                <div className="lg:col-span-2">
                    <LazyLoadWidget>
                        <DataTable title="Top 10 Lead Sources" headers={['Source', 'Leads', 'Conversion %', 'Avg. Revenue']} data={topLeadSourcesData} />
                    </LazyLoadWidget>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LazyLoadWidget>
                    <DataViewContainer
                        title="Revenue by Source"
                        tableContent={<DataTable title="" isEmbedded headers={['Source', 'Revenue']} data={revenueBySourceData.map(d => ({ source: d.name, revenue: `$${d.revenue.toLocaleString()}`}))} />}
                        chartContent={
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart layout="vertical" data={revenueBySourceData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis type="number" tickFormatter={(val) => `$${Number(val)/1000}k`} />
                                    <YAxis dataKey="name" type="category" width={80} />
                                    <Tooltip formatter={(val) => `$${Number(val).toLocaleString()}`} />
                                    <Bar dataKey="revenue" fill="#3b82f6" />
                                </BarChart>
                            </ResponsiveContainer>
                        }
                    />
                </LazyLoadWidget>
                <LazyLoadWidget>
                    <DataViewContainer
                        title="Lost Leads by Reason"
                        tableContent={<DataTable title="" isEmbedded headers={['Reason', 'Count', 'Value']} data={lostLeadsByReasonData.map(d => ({ reason: d.name, count: d.count, value: `$${d.value.toLocaleString()}`}))} />}
                        chartContent={
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={lostLeadsByReasonData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                        {lostLeadsByReasonData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                    </Pie>
                                    <Tooltip formatter={(value) => `${value} leads`} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        }
                    />
                </LazyLoadWidget>
            </div>
        </div>
    );
};

export default CrmLeadsDashboard;
import React, { useState, useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart } from 'recharts';
import {
  ceoV2SummaryKpis,
  salesDetailsYoYData,
  salesQuantityYoYData,
  salesByCategoryYoYData,
  ecommerceUnsaleableProductsData,
  saleableProductsData,
  employeeSalesReportData,
  customerTagsData,
  ceoV2SalesByChannelData,
  hourlySalesData,
} from '../constants';
import DataTable from '../components/DataTable';
import LazyLoadWidget from '../components/LazyLoadWidget';
import DataViewContainer from '../components/DataViewContainer';
import { TrendDownIcon, TrendUpIcon, DownloadIcon } from '../components/icons';
import KanbanView from '../components/KanbanView';
import ChartCard from '../components/ChartCard';
import { DashboardFiltersState, DashboardTemplate } from '../types';
import DashboardFilters from '../components/DashboardFilters';

const SummaryCard: React.FC<{
    title: string;
    currentValue: string;
    lastYearValue?: string;
    meta?: string;
    trend?: number[];
    compareMode: boolean;
}> = ({ title, currentValue, lastYearValue, meta, trend, compareMode }) => {
    
    const parseValue = (value: string | undefined): number => {
        if (!value) return 0;
        return parseFloat(value.replace(/[^0-9.-]+/g, ''));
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
            <div className="bg-card p-4 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col justify-between">
                <div>
                    <p className="text-sm font-medium text-text-secondary truncate">{title}</p>
                    <div className="grid grid-cols-2 gap-x-2 mt-2">
                        <div>
                            <p className="text-xs text-text-secondary">This Year</p>
                            <p className="text-xl font-bold text-text-primary truncate">{currentValue}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary">Last Year</p>
                            <p className="text-xl font-bold text-slate-500 truncate">{lastYearValue}</p>
                        </div>
                    </div>
                </div>
                {changePercentage !== null && (
                     <div className="flex items-center mt-2">
                        <span className={`flex items-center text-sm font-semibold ${isIncrease ? 'text-green-500' : 'text-red-500'}`}>
                        {isIncrease ? <TrendUpIcon className="w-4 h-4 mr-1" /> : <TrendDownIcon className="w-4 h-4 mr-1" />}
                        {changePercentage.toFixed(1)}%
                        </span>
                        <span className="text-xs text-text-secondary ml-1">vs last year</span>
                    </div>
                )}
            </div>
        )
    }

    return (
        <div className="bg-card p-4 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col justify-between">
            <div>
                <p className="text-sm font-medium text-text-secondary">{title}</p>
                <p className="text-3xl font-bold text-text-primary mt-1">{currentValue}</p>
                {meta && <p className="text-xs text-text-secondary mt-1">{meta}</p>}
            </div>
            {trend && (
                <div className="h-12 mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trend.map(v => ({ v }))} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#244293" stopOpacity={0.4}/>
                                    <stop offset="95%" stopColor="#244293" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="v" stroke="#244293" strokeWidth={2} fill="url(#colorTrend)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
};

interface CeoDashboardProps {
    filters: DashboardFiltersState;
    isCustom?: boolean;
    onFiltersChange?: (filters: DashboardFiltersState) => void;
    filterConfig?: DashboardTemplate['filterConfig'];
    customTitle?: string;
}

const CeoDashboard: React.FC<CeoDashboardProps> = ({ filters, isCustom, onFiltersChange, filterConfig, customTitle }) => {
    const [compareYear, setCompareYear] = useState(false);

    const salesDetailsHeaders = useMemo(() => {
        const base = ['ID', 'Date', 'Customer', 'Total'];
        if (compareYear) return [...base, 'Total Last Year', 'Refund'];
        return base;
    }, [compareYear]);

    const employeeSalesHeaders = useMemo(() => {
        const base = ['Employee', 'Sales', 'Orders', 'Avg Deal Size'];
        if (compareYear) return [...base, 'Sales Last Year'];
        return base;
    }, [compareYear]);
    
    const salesDetailsTableData = useMemo(() => salesDetailsYoYData.map(d => ({
        id: d.id, date: d.date, customer: d.customer, total: `$${d.total.toLocaleString()}`,
        totallastyear: `$${d.totalLastYear.toLocaleString()}`, refund: `$${d.refund.toLocaleString()}`
    })), []);

    const employeeSalesTableData = useMemo(() => employeeSalesReportData.map(d => ({
        employee: d.employee, sales: `$${d.sales.toLocaleString()}`, orders: d.orders,
        'avg dealsize': `$${d['avg deal size'].toLocaleString()}`, saleslastyear: `$${d.salesLastYear.toLocaleString()}`
    })), []);

    const salesByChannelHeaders = useMemo(() => {
        const base = ['Channel', 'Total Sales', 'Total Refunds'];
        if (compareYear) return [...base, 'Total Sales (Last Year)', 'Total Refunds (Last Year)'];
        return base;
    }, [compareYear]);

    const salesByChannelTableData = useMemo(() => ceoV2SalesByChannelData.map(d => ({
        channel: d.channel, 'totalsales': `$${d.salesThisYear.toLocaleString()}`,
        'totalrefunds': `$${d.refundThisYear.toLocaleString()}`, 'totalsales(lastyear)': `$${d.salesLastYear.toLocaleString()}`,
        'totalrefunds(lastyear)': `$${d.refundLastYear.toLocaleString()}`
    })), []);

    const salesByChannelChartData = useMemo(() => ceoV2SalesByChannelData.map(d => ({
        name: d.channel, 'This Year Sales': d.salesThisYear, 'Last Year Sales': d.salesLastYear,
    })), []);

    return (
        <div className="space-y-6">
            {isCustom ? (
                <div>
                    <h2 className="text-2xl font-bold text-text-primary mb-2">{customTitle}</h2>
                    <DashboardFilters isEmbedded filters={filters} onFiltersChange={onFiltersChange!} config={filterConfig} />
                </div>
            ) : (
                <div className="flex flex-wrap justify-between items-center gap-4">
                    <h2 className="text-2xl font-bold text-text-primary">CEO Executive Dashboard</h2>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.values(ceoV2SummaryKpis).map(kpi => (
                    <SummaryCard key={kpi.title} {...kpi} compareMode={compareYear} />
                ))}
            </div>

            <LazyLoadWidget>
                <ChartCard title="Today's Hourly Sale">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={hourlySalesData} margin={{ top: 5, right: 20, left: 20, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="hour" angle={-45} textAnchor="end" height={50} tick={{ fontSize: 12 }} label={{ value: 'Hours', position: 'insideBottom', offset: -10 }} /><YAxis yAxisId="left" tickFormatter={(val) => `$${Number(val/1000).toFixed(1)}k`} label={{ value: 'Sales ($)', angle: -90, position: 'insideLeft', offset: -10 }} /><YAxis yAxisId="right" orientation="right" label={{ value: 'Total Orders', angle: 90, position: 'insideRight', offset: -10 }} /><Tooltip formatter={(value, name) => name === 'Sales' ? `$${Number(value).toLocaleString()}` : value} /><Legend verticalAlign="top" height={36}/><Line yAxisId="left" type="monotone" dataKey="sales" name="Sales" stroke="#244293" strokeWidth={2} dot={false} /><Line yAxisId="right" type="monotone" dataKey="orders" name="Total Orders" stroke="#10b981" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>
            </LazyLoadWidget>

            <LazyLoadWidget>
                <DataViewContainer title="Sales Details (Year-over-Year)" isPrecomputed tableContent={<DataTable title="" isEmbedded headers={salesDetailsHeaders} data={salesDetailsTableData} />} />
            </LazyLoadWidget>
            
            <LazyLoadWidget>
                <DataViewContainer title="Sales & Refunds by Channel" isPrecomputed tableContent={<DataTable title="" isEmbedded headers={salesByChannelHeaders} data={salesByChannelTableData} />}
                    chartContent={
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={salesByChannelChartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis tickFormatter={(val) => `$${Number(val)/1000}k`} /><Tooltip formatter={(val) => `$${Number(val).toLocaleString()}`} /><Legend />{compareYear && <Bar dataKey="Last Year Sales" fill="#a0aec0" />}<Bar dataKey="This Year Sales" fill="#244293" /></BarChart>
                        </ResponsiveContainer>
                    }
                />
            </LazyLoadWidget>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LazyLoadWidget>
                    <DataViewContainer title="Sales Quantity Comparison" initialView="chart" tableContent={<DataTable title="" isEmbedded headers={compareYear ? ['Month', 'This Year', 'Last Year'] : ['Month', 'This Year']} data={salesQuantityYoYData.map(d => ({ month: d.name, thisyear: d['This Year'], lastyear: d['Last Year'] }))} />}
                        chartContent={
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={salesQuantityYoYData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip formatter={(value) => (typeof value === 'number' ? value.toLocaleString() : value)} /><Legend />{compareYear && <Bar dataKey="Last Year" fill="#a0aec0" />}<Bar dataKey="This Year" fill="#244293" /></BarChart>
                            </ResponsiveContainer>
                        }
                    />
                </LazyLoadWidget>
                <LazyLoadWidget>
                    <DataViewContainer title="Sales by Category" initialView="chart" tableContent={<DataTable title="" isEmbedded headers={compareYear ? ['Category', 'This Year', 'Last Year'] : ['Category', 'This Year']} data={salesByCategoryYoYData.map(d => ({ category: d.name, thisyear: `$${d['This Year'].toLocaleString()}`, lastyear: `$${d['Last Year'].toLocaleString()}` }))} />}
                        chartContent={
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={salesByCategoryYoYData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}><CartesianGrid strokeDasharray="3 3" /><XAxis type="number" tickFormatter={(val) => `$${Number(val)/1000}k`} /><YAxis dataKey="name" type="category" width={80} /><Tooltip formatter={(val) => `$${Number(val).toLocaleString()}`} /><Legend />{compareYear && <Bar dataKey="Last Year" fill="#a0aec0" />}<Bar dataKey="This Year" fill="#10b981" /></BarChart>
                            </ResponsiveContainer>
                        }
                    />
                </LazyLoadWidget>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LazyLoadWidget><DataTable title="Unsaleable Product Report" headers={['Product', 'SKU', 'Quantity', 'Reason']} data={ecommerceUnsaleableProductsData} /></LazyLoadWidget>
                <LazyLoadWidget><DataTable title="Saleable Product Report" headers={['Product', 'SKU', 'Stock', 'Price']} data={saleableProductsData} /></LazyLoadWidget>
            </div>

            <LazyLoadWidget>
                <DataViewContainer title="Employee Sales Report" tableContent={<DataTable title="" isEmbedded headers={employeeSalesHeaders} data={employeeSalesTableData} />} />
            </LazyLoadWidget>
            
            <LazyLoadWidget>
                <DataViewContainer title="Customer Tags Report" tableContent={<DataTable title="" isEmbedded headers={['Tag', 'Customers', 'Total Sales']} data={customerTagsData.map(t => ({...t, totalSales: `$${t.totalSales.toLocaleString()}`}))} />}
                    chartContent={
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={customerTagsData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="tag" /><YAxis yAxisId="left" orientation="left" stroke="#244293" label={{ value: 'Customers', angle: -90, position: 'insideLeft' }} /><YAxis yAxisId="right" orientation="right" stroke="#10b981" label={{ value: 'Total Sales', angle: 90, position: 'insideRight' }} tickFormatter={(val) => `$${Number(val)/1000}k`} /><Tooltip formatter={(val, name) => name === 'Total Sales' ? `$${Number(val).toLocaleString()}`: val} /><Legend /><Bar yAxisId="left" dataKey="customers" fill="#244293" name="Customers" /><Bar yAxisId="right" dataKey="totalSales" fill="#10b981" name="Total Sales" /></BarChart>
                        </ResponsiveContainer>
                    }
                    kanbanContent={<KanbanView columns={customerTagsData.map(tag => ({ id: tag.tag, title: tag.tag, cards: [{ id: 1, title: `${tag.customers} Customers`, description: `Total Sales: $${tag.totalSales.toLocaleString()}`}] }))} />}
                />
            </LazyLoadWidget>
        </div>
    );
};

export default CeoDashboard;

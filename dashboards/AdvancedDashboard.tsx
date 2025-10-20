import React, { useState, useEffect } from 'react';
import { Area, AreaChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ChartCard from '../components/ChartCard';
import KpiCard from '../components/KpiCard';
import { advancedKpis, forecastData } from '../constants';
import { getAiInsights, AiInsight } from '../services/geminiService';
import { AlertIcon } from '../components/icons';
import { DashboardFiltersState, DashboardTemplate } from '../types';
import DashboardFilters from '../components/DashboardFilters';

const AlertItem: React.FC<{ insight: AiInsight }> = ({ insight }) => {
    const colorClasses = {
        alert: 'bg-red-100 border-red-500 text-red-700',
        info: 'bg-blue-100 border-blue-500 text-blue-700',
        success: 'bg-green-100 border-green-500 text-green-700',
    };
    return (
        <div className={`p-4 rounded-lg border-l-4 ${colorClasses[insight.type]}`}>
            <div className="flex">
                <div className="flex-shrink-0">
                    <AlertIcon className={`h-5 w-5 ${colorClasses[insight.type].split(' ')[2]}`} />
                </div>
                <div className="ml-3">
                    <p className="text-sm font-bold">{insight.message}</p>
                    <p className="text-sm mt-1">{insight.details}</p>
                </div>
            </div>
        </div>
    );
};

interface AdvancedDashboardProps {
    filters: DashboardFiltersState;
    isCustom?: boolean;
    onFiltersChange?: (filters: DashboardFiltersState) => void;
    filterConfig?: DashboardTemplate['filterConfig'];
    customTitle?: string;
}

const AdvancedDashboard: React.FC<AdvancedDashboardProps> = ({ filters, isCustom, onFiltersChange, filterConfig, customTitle }) => {
    const [insights, setInsights] = useState<AiInsight[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInsights = async () => {
            setLoading(true);
            const data = await getAiInsights();
            setInsights(data);
            setLoading(false);
        };
        fetchInsights();
    }, []);


    return (
        <div className="space-y-6">
            {isCustom && (
                <div>
                    <h2 className="text-2xl font-bold text-text-primary mb-2">{customTitle}</h2>
                    <DashboardFilters isEmbedded filters={filters} onFiltersChange={onFiltersChange!} config={filterConfig} />
                </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {advancedKpis.map((kpi) => (
                    <KpiCard key={kpi.title} {...kpi} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <ChartCard title="Sales Forecast (Next 4 Weeks)">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={forecastData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis tickFormatter={(value) => `$${Number(value)/1000}k`}/>
                                <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`}/>
                                <Legend />
                                <Line type="monotone" dataKey="sales" name="Actual Sales" stroke="#8884d8" strokeWidth={2} />
                                <Line type="monotone" dataKey="forecast" name="Forecasted Sales" stroke="#82ca9d" strokeDasharray="5 5" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </div>
                <div className="lg:col-span-1 bg-card p-6 rounded-xl shadow-sm border border-slate-200 h-full">
                     <h3 className="text-lg font-semibold text-text-primary mb-4">AI-Based Alert Center</h3>
                     {loading ? (
                         <div className="flex items-center justify-center h-full">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
                         </div>
                     ) : (
                         <div className="space-y-4 overflow-y-auto h-[20rem]">
                             {insights.map(insight => <AlertItem key={insight.id} insight={insight} />)}
                         </div>
                     )}
                </div>
            </div>
        </div>
    );
};

export default AdvancedDashboard;

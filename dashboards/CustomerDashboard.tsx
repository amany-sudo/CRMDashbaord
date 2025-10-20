import React, { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import KpiCard from '../components/KpiCard';
import {
  customerKpis,
  customersByInvoiceValueData,
  customersByOrdersData,
  customersByDobData,
  customersByAddressData,
  customersByProductData,
  frequentCustomersData,
  paymentMethodSummaryData,
  customerPaymentTransactions,
  customersByOrderTypeData,
} from '../constants';
import DataViewContainer from '../components/DataViewContainer';
import DataTable from '../components/DataTable';
import KanbanView from '../components/KanbanView';
import { ChartBarIcon, PieChartIcon } from '../components/icons';
import LazyLoadWidget from '../components/LazyLoadWidget';
import { DashboardFiltersState, DashboardTemplate } from '../types';
import DashboardFilters from '../components/DashboardFilters';

// A local component to handle chart type switching (Bar/Pie)
const ChartView: React.FC<{
  barData: any[];
  pieData: any[];
  barKey: string;
  pieKey: string;
  pieNameKey: string;
  xAxisKey: string;
  yAxisFormatter?: (value: any) => string;
  tooltipFormatter?: (value: any) => string;
}> = ({ barData, pieData, barKey, pieKey, pieNameKey, xAxisKey, yAxisFormatter, tooltipFormatter }) => {
  const [chartType, setChartType] = useState<'bar' | 'pie'>('bar');
  const COLORS = ['#244293', '#10b981', '#3b82f6', '#f97316', '#8b5cf6'];

  return (
    <div className="h-full w-full flex flex-col">
      <div className="flex justify-end mb-2">
        <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setChartType('bar')}
            className={`p-1.5 rounded-md ${chartType === 'bar' ? 'bg-white text-brand-primary shadow-sm' : 'text-text-secondary hover:bg-slate-200'}`}
            aria-label="Bar Chart"
          >
            <ChartBarIcon className="w-5 h-5" />
          </button>
          <button
            onClick={() => setChartType('pie')}
            className={`p-1.5 rounded-md ${chartType === 'pie' ? 'bg-white text-brand-primary shadow-sm' : 'text-text-secondary hover:bg-slate-200'}`}
            aria-label="Pie Chart"
          >
            <PieChartIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={barData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xAxisKey} />
              <YAxis tickFormatter={yAxisFormatter} />
              <Tooltip formatter={tooltipFormatter || ((value: any) => value.toLocaleString())} />
              <Bar dataKey={barKey} fill="#244293" />
            </BarChart>
          ) : (
            <PieChart>
              <Pie data={pieData} dataKey={pieKey} nameKey={pieNameKey} cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={tooltipFormatter || ((value: any) => value.toLocaleString())} />
              <Legend />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

type CustomerSegment = {
    title: string;
    customers: any[];
};

type CustomerSegments = {
    [key: string]: CustomerSegment;
};

interface CustomerDashboardProps {
    filters: DashboardFiltersState;
    isCustom?: boolean;
    onFiltersChange?: (filters: DashboardFiltersState) => void;
    filterConfig?: DashboardTemplate['filterConfig'];
    customTitle?: string;
}

const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ filters, isCustom, onFiltersChange, filterConfig, customTitle }) => {
    
    const { includeDefaultCustomers } = filters;
    
    const filteredInvoiceData = useMemo(() => includeDefaultCustomers ? customersByInvoiceValueData : customersByInvoiceValueData.filter(c => c.type === 'Named'), [includeDefaultCustomers]);
    const filteredOrdersData = useMemo(() => includeDefaultCustomers ? customersByOrdersData : customersByOrdersData.filter(c => c.type === 'Named'), [includeDefaultCustomers]);
    const filteredDobData = useMemo(() => includeDefaultCustomers ? customersByDobData : customersByDobData.filter(c => c.type === 'Named'), [includeDefaultCustomers]);
    const filteredAddressData = useMemo(() => includeDefaultCustomers ? customersByAddressData : customersByAddressData.filter(c => c.type === 'Named'), [includeDefaultCustomers]);
    const filteredProductData = useMemo(() => includeDefaultCustomers ? customersByProductData : customersByProductData.filter(c => c.type === 'Named'), [includeDefaultCustomers]);
    const filteredFrequentData = useMemo(() => includeDefaultCustomers ? frequentCustomersData : frequentCustomersData.filter(c => c.type === 'Named'), [includeDefaultCustomers]);
    const filteredPaymentTransactions = useMemo(() => includeDefaultCustomers ? customerPaymentTransactions : customerPaymentTransactions.filter(c => c.type === 'Named'), [includeDefaultCustomers]);


    const valueSegments = useMemo<CustomerSegments>(() => {
        const segments: CustomerSegments = {
            low: { title: 'Low Value (< $5k)', customers: [] },
            medium: { title: 'Medium Value ($5k - $10k)', customers: [] },
            high: { title: 'High Value (> $10k)', customers: [] },
        };
        filteredInvoiceData.forEach(c => {
            if (c.value <= 5000) segments.low.customers.push(c);
            else if (c.value <= 10000) segments.medium.customers.push(c);
            else segments.high.customers.push(c);
        });
        return segments;
    }, [filteredInvoiceData]);

    const orderSegments = useMemo<CustomerSegments>(() => {
        const segments: CustomerSegments = {
            low: { title: 'Infrequent (1-20 Orders)', customers: [] },
            medium: { title: 'Regular (21-35 Orders)', customers: [] },
            high: { title: 'Frequent (35+ Orders)', customers: [] },
        };
        filteredOrdersData.forEach(c => {
            if (c.orders <= 20) segments.low.customers.push(c);
            else if (c.orders <= 35) segments.medium.customers.push(c);
            else segments.high.customers.push(c);
        });
        return segments;
    }, [filteredOrdersData]);
    
    const ageSegments = useMemo<CustomerSegments>(() => {
        const segments: CustomerSegments = {
            '18-25': { title: '18-25', customers: [] },
            '25-35': { title: '25-35', customers: [] },
            '35-45': { title: '35-45', customers: [] },
        };
        filteredDobData.forEach(c => {
            if (segments[c.segment]) {
                segments[c.segment].customers.push(c);
            }
        });
        return segments;
    }, [filteredDobData]);
    
    const aggregatedData = useMemo(() => {
        const valuePie = Object.values(valueSegments).map((val: CustomerSegment) => ({ name: val.title, count: val.customers.length }));
        const orderPie = Object.values(orderSegments).map((val: CustomerSegment) => ({ name: val.title, count: val.customers.length }));
        const agePie = Object.values(ageSegments).map((val: CustomerSegment) => ({ name: val.title, count: val.customers.length }));
        const addressPie = filteredAddressData.reduce((acc, c) => {
            const existing = acc.find(item => item.name === c.state);
            if(existing) existing.count++;
            else acc.push({ name: c.state, count: 1 });
            return acc;
        }, [] as {name: string, count: number}[]);

        return { valuePie, orderPie, agePie, addressPie };
    }, [valueSegments, orderSegments, ageSegments, filteredAddressData]);

    const paymentMethodTotals = useMemo(() => {
        return paymentMethodSummaryData.reduce((acc, item) => {
            acc.customers += item.customers;
            acc.orders += item.orders;
            acc.totalValue += item.totalValue;
            return acc;
        }, { customers: 0, orders: 0, totalValue: 0 });
    }, []);

    const paymentMethodKanbanColumns = useMemo(() => {
        const columns: { [key: string]: { id: string; title: string; cards: any[] }} = {
            'Credit Card': { id: 'cc', title: 'Credit Card', cards: [] },
            'PayPal': { id: 'pp', title: 'PayPal', cards: [] },
            'Bank Transfer': { id: 'bt', title: 'Bank Transfer', cards: [] },
            'Apple Pay': { id: 'ap', title: 'Apple Pay', cards: [] },
        };

        filteredPaymentTransactions.forEach(t => {
            if (columns[t.method]) {
                columns[t.method].cards.push({
                    id: `${t.customer}-${t.value}`,
                    title: t.customer,
                    description: `Value: $${t.value.toLocaleString()}`,
                    tags: [t.type]
                });
            }
        });

        return Object.values(columns);
    }, [filteredPaymentTransactions]);

    const SummaryKpi = ({ title, value }: { title: string; value: string }) => (
        <div className="text-center px-4">
            <p className="text-xs text-text-secondary uppercase tracking-wider">{title}</p>
            <p className="text-xl font-bold text-brand-primary">{value}</p>
        </div>
    );
    
    const paymentSummaryContent = (
        <div className="flex divide-x divide-slate-200 bg-slate-50 p-2 rounded-lg">
            <SummaryKpi title="Total Customers" value={paymentMethodTotals.customers.toLocaleString()} />
            <SummaryKpi title="Total Orders" value={paymentMethodTotals.orders.toLocaleString()} />
            <SummaryKpi title="Total Value" value={`$${(paymentMethodTotals.totalValue / 1000).toFixed(0)}k`} />
        </div>
    );

  return (
    <div className="space-y-6">
      {isCustom && (
          <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">{customTitle}</h2>
              <DashboardFilters isEmbedded filters={filters} onFiltersChange={onFiltersChange!} config={filterConfig} />
          </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {customerKpis.map((kpi) => (
          <KpiCard key={kpi.title} {...kpi} />
        ))}
      </div>
        
        <LazyLoadWidget eager>
            <DataViewContainer
                title="Customers by Invoice Value"
                isPrecomputed
                tableContent={<DataTable title="" isEmbedded headers={['Customer', 'Type', 'Invoice Value', 'Total Orders']} data={filteredInvoiceData.map(c => ({ customer: c.customer, type: c.type, 'invoicevalue': `$${c.value.toLocaleString()}`, 'totalorders': c.orders }))} />}
                chartContent={<ChartView barData={filteredInvoiceData} pieData={aggregatedData.valuePie} barKey="value" pieKey="count" pieNameKey="name" xAxisKey="customer" yAxisFormatter={(val) => `$${Number(val/1000)}k`} tooltipFormatter={(val) => `$${Number(val).toLocaleString()}`} />}
                kanbanContent={<KanbanView columns={Object.entries(valueSegments).map(([key, val]: [string, CustomerSegment]) => ({ id: key, title: val.title, cards: val.customers.map(c => ({ id: c.customer, title: c.customer, description: `Value: $${c.value.toLocaleString()}`, tags: [c.type] })) }))} />}
            />
        </LazyLoadWidget>

        <LazyLoadWidget>
             <DataViewContainer
                title="Customers by Order Type"
                isPrecomputed
                tableContent={
                    <DataTable 
                        title="" 
                        isEmbedded 
                        headers={['Order Type', 'Named Customers', 'Default Customers', 'Total Orders', 'Total Value']} 
                        data={customersByOrderTypeData.map(d => ({
                            ordertype: d.type,
                            namedcustomers: d.namedCustomers.toLocaleString(),
                            defaultcustomers: d.defaultCustomers.toLocaleString(),
                            totalorders: d.orders.toLocaleString(),
                            totalvalue: `$${d.totalValue.toLocaleString()}`
                        }))} 
                    />
                }
                chartContent={
                    <ChartView 
                        barData={customersByOrderTypeData} 
                        pieData={customersByOrderTypeData.map(d => ({ name: d.type, value: d.totalValue }))}
                        barKey="totalValue" 
                        pieKey="value" 
                        pieNameKey="name" 
                        xAxisKey="type" 
                        yAxisFormatter={(val) => `$${Number(val/1000)}k`} 
                        tooltipFormatter={(val) => `$${Number(val).toLocaleString()}`}
                    />
                }
            />
        </LazyLoadWidget>

        <LazyLoadWidget>
            <DataViewContainer
                title="Customers by Number of Orders"
                isAsyncReport
                tableContent={<DataTable title="" isEmbedded headers={['Customer', 'Type', 'Orders', 'Total Value']} data={filteredOrdersData.map(c => ({customer: c.customer, type: c.type, orders: c.orders, value: `$${Number(c.value.replace(/[^0-9.-]+/g,"")).toLocaleString()}`}))} />}
                chartContent={<ChartView barData={filteredOrdersData} pieData={aggregatedData.orderPie} barKey="orders" pieKey="count" pieNameKey="name" xAxisKey="customer" />}
                kanbanContent={<KanbanView columns={Object.entries(orderSegments).map(([key, val]: [string, CustomerSegment]) => ({ id: key, title: val.title, cards: val.customers.map(c => ({ id: c.customer, title: c.customer, description: `${c.orders} orders`, tags: [c.type] })) }))} />}
            />
        </LazyLoadWidget>
        
        <LazyLoadWidget>
            <DataViewContainer
                title="Customers by Date of Birth"
                tableContent={<DataTable title="" isEmbedded headers={['Customer', 'Type', 'Date of Birth', 'Age']} data={filteredDobData.map(c => ({ customer: c.customer, type: c.type, dateofbirth: c.dob, age: c.age }))} />}
                chartContent={<ChartView barData={filteredDobData} pieData={aggregatedData.agePie} barKey="age" pieKey="count" pieNameKey="name" xAxisKey="customer" />}
                kanbanContent={<KanbanView columns={Object.entries(ageSegments).map(([key, val]: [string, CustomerSegment]) => ({ id: key, title: `Age ${val.title}`, cards: val.customers.map(c => ({ id: c.customer, title: c.customer, description: `${c.age} years old`, tags: [c.type] })) }))} />}
            />
        </LazyLoadWidget>

        <LazyLoadWidget>
            <DataViewContainer
                title="Customers by Delivery Address"
                tableContent={<DataTable title="" isEmbedded headers={['Customer Name', 'Type', 'Address', 'City', 'State']} data={filteredAddressData.map(c => ({...c, customertype: c.type}))} />}
                chartContent={<ChartView barData={aggregatedData.addressPie} pieData={aggregatedData.addressPie} barKey="count" pieKey="count" pieNameKey="name" xAxisKey="name" />}
            />
        </LazyLoadWidget>

        <LazyLoadWidget>
            <DataViewContainer
                title="Customers Who Bought Specific Products"
                tableContent={<DataTable title="" isEmbedded headers={['Customer', 'Type', 'Product', 'Quantity', 'Total']} data={filteredProductData} />}
            />
        </LazyLoadWidget>
        
        <LazyLoadWidget>
            <DataViewContainer
                title="Customers by Payment Method"
                isPrecomputed
                summaryContent={paymentSummaryContent}
                tableContent={
                    <DataTable 
                        title="" 
                        isEmbedded 
                        headers={['Payment Method', 'Unique Customers', 'Total Orders', 'Total Value']} 
                        data={paymentMethodSummaryData.map(d => ({
                            paymentmethod: d.method,
                            uniquecustomers: d.customers.toLocaleString(),
                            totalorders: d.orders.toLocaleString(),
                            totalvalue: `$${d.totalValue.toLocaleString()}`
                        }))} 
                    />
                }
                chartContent={
                    <ChartView 
                        barData={paymentMethodSummaryData} 
                        pieData={paymentMethodSummaryData.map(d => ({ name: d.method, value: d.totalValue }))}
                        barKey="totalValue" 
                        pieKey="value" 
                        pieNameKey="name" 
                        xAxisKey="method" 
                        yAxisFormatter={(val) => `$${Number(val/1000)}k`} 
                        tooltipFormatter={(val) => `$${Number(val).toLocaleString()}`}
                    />
                }
                kanbanContent={<KanbanView columns={paymentMethodKanbanColumns} />}
            />
        </LazyLoadWidget>

        <LazyLoadWidget>
            <DataViewContainer
                title="Customers Who Order Frequently"
                tableContent={<DataTable title="" isEmbedded headers={['Customer', 'Type', 'Frequent Time', 'Frequent Day', 'Total Orders']} data={filteredFrequentData} />}
            />
        </LazyLoadWidget>
    </div>
  );
};

export default CustomerDashboard;

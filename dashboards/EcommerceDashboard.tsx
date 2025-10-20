import React, { useState, useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Pie, PieChart, Cell } from 'recharts';
import KpiCard from '../components/KpiCard';
import { ecommerceKpis, ecommerceSalesByCategoryData, ecommerceMonthlySalesData, ecommerceSalespersonKpisData, ecommerceTopCustomersData, ecommerceUnsaleableProductsData, ecommerceSalesDetailsData, ecommerceSalesLast7DaysData, ecommerceProductDetailsData } from '../constants';
import DataViewContainer from '../components/DataViewContainer';
import DataTable from '../components/DataTable';
import { ProductDetails, DashboardFiltersState, DashboardTemplate } from '../types';
import ProductDetailView from '../components/ProductDetailView';
import LazyLoadWidget from '../components/LazyLoadWidget';
import DashboardFilters from '../components/DashboardFilters';

interface EcommerceDashboardProps {
    filters: DashboardFiltersState;
    isCustom?: boolean;
    onFiltersChange?: (filters: DashboardFiltersState) => void;
    filterConfig?: DashboardTemplate['filterConfig'];
    customTitle?: string;
}

const EcommerceDashboard: React.FC<EcommerceDashboardProps> = ({ filters, isCustom, onFiltersChange, filterConfig, customTitle }) => {
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
  const [selectedProduct, setSelectedProduct] = useState<ProductDetails>(ecommerceProductDetailsData[0]);

  const filteredTopCustomersData = useMemo(() => {
    return filters.includeDefaultCustomers ? ecommerceTopCustomersData : ecommerceTopCustomersData.filter(c => c.type === 'Named');
  }, [filters.includeDefaultCustomers]);

  return (
    <div className="space-y-6">
      {isCustom && (
          <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">{customTitle}</h2>
              <DashboardFilters isEmbedded filters={filters} onFiltersChange={onFiltersChange!} config={filterConfig} />
          </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {ecommerceKpis.map((kpi) => (
          <KpiCard key={kpi.title} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LazyLoadWidget eager>
            <DataViewContainer
                title="Sales by Category"
                tableContent={
                    <DataTable
                        title="Sales by Category"
                        isEmbedded
                        headers={['Name', 'Sales']}
                        data={ecommerceSalesByCategoryData.map(d => ({...d, sales: `$${d.sales.toLocaleString()}`}))}
                    />
                }
                chartContent={
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={ecommerceSalesByCategoryData} dataKey="sales" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {ecommerceSalesByCategoryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                }
            />
        </LazyLoadWidget>
        <LazyLoadWidget eager>
            <DataViewContainer
                title="Sales Monthly Report"
                tableContent={
                    <DataTable
                        title="Sales Monthly Report"
                        isEmbedded
                        headers={['Month', 'Sales']}
                        data={ecommerceMonthlySalesData.map(d => ({ ...d, sales: `$${d.sales.toLocaleString()}` }))}
                    />
                }
                chartContent={
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={ecommerceMonthlySalesData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis tickFormatter={(value) => `$${Number(value)/1000}k`} />
                            <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                            <Legend />
                            <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                }
            />
        </LazyLoadWidget>
        <LazyLoadWidget>
            <DataViewContainer
                title="Sales Last 7 Days"
                tableContent={
                    <DataTable
                        title="Sales Last 7 Days"
                        isEmbedded
                        headers={['Day', 'Sales']}
                        data={ecommerceSalesLast7DaysData.map(d => ({ ...d, sales: `$${d.sales.toLocaleString()}` }))}
                    />
                }
                chartContent={
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={ecommerceSalesLast7DaysData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis tickFormatter={(value) => `$${Number(value)/1000}k`} />
                            <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                            <Legend />
                            <Line type="monotone" dataKey="sales" stroke="#ff7300" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                }
            />
        </LazyLoadWidget>
      </div>

        <LazyLoadWidget>
            <DataViewContainer
            title="Salesperson KPIs"
            tableContent={
                <DataTable
                title="Salesperson KPIs"
                isEmbedded
                headers={['Salesperson', 'Sales', 'Orders', 'Conversion']}
                data={ecommerceSalespersonKpisData}
                />
            }
            chartContent={
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ecommerceSalespersonKpisData.map(d => ({...d, salesValue: parseFloat(d.sales.replace(/[^0-9.-]+/g,""))}))} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="salesperson" />
                            <YAxis tickFormatter={(value) => `$${Number(value)/1000}k`}/>
                            <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`}/>
                            <Bar dataKey="salesValue" name="Sales" fill="#8884d8" />
                        </BarChart>
                    </ResponsiveContainer>
                }
            />
        </LazyLoadWidget>

        <LazyLoadWidget>
            <DataViewContainer
            title="Top Customers by Sales"
            tableContent={
                <DataTable
                title="Top Customers by Sales"
                isEmbedded
                headers={['Customer', 'Type', 'Total Spent', 'Orders']}
                data={filteredTopCustomersData.map(d => ({ ...d, totalspent: `$${d.totalspent.toLocaleString()}` }))}
                />
            }
            />
        </LazyLoadWidget>

      <LazyLoadWidget>
        <DataViewContainer
            title="Sales Details"
            tableContent={
                <DataTable
                title="Sales Details"
                isEmbedded
                headers={['ID', 'Customer', 'Date', 'Product', 'Quantity', 'Price', 'Total']}
                data={ecommerceSalesDetailsData}
                />
            }
            />
      </LazyLoadWidget>
        
        <LazyLoadWidget>
            <DataViewContainer
                title="Unsaleable Product Report"
                tableContent={
                    <DataTable
                    title="Unsaleable Product Report"
                    isEmbedded
                    headers={['Product', 'SKU', 'Quantity', 'Reason']}
                    data={ecommerceUnsaleableProductsData}
                    />
                }
                />
        </LazyLoadWidget>
      
        <LazyLoadWidget>
            <div className="bg-card p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Product Details Lookup</h3>
                <div className="flex flex-wrap gap-2 mb-6 border-b pb-4">
                {ecommerceProductDetailsData.map(product => (
                    <button
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                        selectedProduct.id === product.id
                        ? 'bg-brand-primary text-white'
                        : 'bg-slate-100 text-text-secondary hover:bg-slate-200'
                    }`}
                    >
                    {product.name}
                    </button>
                ))}
                </div>
                {selectedProduct && <ProductDetailView product={selectedProduct} />}
            </div>
        </LazyLoadWidget>
    </div>
  );
};

export default EcommerceDashboard;

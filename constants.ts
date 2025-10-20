import React from 'react';
import { KpiData, ProductDetails } from './types';
import { CustomerIcon, PosIcon, EcommerceIcon, AdvancedIcon, CEOReportIcon, CrmIcon } from './components/icons';

// Mock data for filters
export const mockChannels = ['Online Store', 'Direct Sales', 'Resellers', 'Marketplace', 'POS - Downtown', 'POS - Kiosk'];
export const mockBranches = ['Downtown', 'Uptown', 'Westside', 'Eastside'];
export const mockAreas = ['North', 'South', 'East', 'West'];
export const mockUsers = ['Admin User', 'Sales Manager', 'Marketing Lead'];
export const mockSalesTeams = ['Sales Team Alpha', 'Sales Team Bravo', 'Corporate Sales'];
export const mockLeadSources = ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Trade Show'];


// New constants for POS filtering
export const mockPosChannels = ['POS - Downtown', 'POS - Kiosk'];

export const mockPosConfigs = [
    { id: 'dt-main-1', name: 'Downtown - Main Counter' },
    { id: 'dt-drive-1', name: 'Downtown - Drive-Thru' },
    { id: 'kiosk-mall-1', name: 'Mall Kiosk A' },
    { id: 'kiosk-mall-2', name: 'Mall Kiosk B' },
];


// Customer Dashboard Data
// FIX: Replaced JSX syntax with React.createElement to fix TypeScript errors in a .ts file.
export const customerKpis: KpiData[] = [
    { title: 'Total Customers', value: '12,450', change: '+12.5%', changeType: 'increase', icon: React.createElement(CustomerIcon) },
    { title: 'New Customers (Last 30d)', value: '1,200', change: '+8.2%', changeType: 'increase', icon: React.createElement(CustomerIcon) },
    { title: 'Customer Churn Rate', value: '1.2%', change: '-0.3%', changeType: 'decrease', icon: React.createElement(CustomerIcon) },
    { title: 'Lifetime Value (LTV)', value: '$8,450', change: '+2.1%', changeType: 'increase', icon: React.createElement(CustomerIcon) },
];

export const customersByOrdersData = [
    { customer: 'Acme Corp', orders: 45, value: '$12,000', type: 'Named' },
    { customer: 'Stark Industries', orders: 38, value: '$8,500', type: 'Named' },
    { customer: 'Wayne Enterprises', orders: 35, value: '$11,500', type: 'Named' },
    { customer: 'Cyberdyne Systems', orders: 25, value: '$7,800', type: 'Named' },
    { customer: 'Default Customer #1', orders: 23, value: '$4,100', type: 'Default' },
    { customer: 'Globex Corporation', orders: 22, value: '$5,200', type: 'Named' },
    { customer: 'Ollivander\'s Wand Shop', orders: 18, value: '$3,100', type: 'Named' },
    { customer: 'Default Customer #2', orders: 15, value: '$1,500', type: 'Default' },
];

export const customersByInvoiceValueData = [
    { customer: 'Wayne Enterprises', value: 11500, orders: 35, type: 'Named' },
    { customer: 'Acme Corp', value: 12000, orders: 45, type: 'Named' },
    { customer: 'Stark Industries', value: 8500, orders: 38, type: 'Named' },
    { customer: 'Cyberdyne Systems', value: 7800, orders: 25, type: 'Named' },
    { customer: 'Soylent Corp', value: 4500, orders: 15, type: 'Named' },
    { customer: 'Default Customer #3', value: 3200, orders: 11, type: 'Default' },
    { customer: 'Initech', value: 2500, orders: 12, type: 'Named' },
];

export const customersByDobData = [
    { customer: 'John Smith', dob: '1985-06-15', age: 39, segment: '35-45', type: 'Named' },
    { customer: 'Jane Doe', dob: '1992-11-20', age: 31, segment: '25-35', type: 'Named' },
    { customer: 'Peter Jones', dob: '2001-02-10', age: 23, segment: '18-25', type: 'Named' },
    { customer: 'Default Customer #4', dob: 'N/A', age: 0, segment: 'N/A', type: 'Default' },
    { customer: 'Mary Johnson', dob: '1978-09-01', age: 45, segment: '35-45', type: 'Named' },
    { customer: 'David Williams', dob: '1998-04-25', age: 26, segment: '25-35', type: 'Named' },
];

export const customersByProductData = [
    { customer: 'TechSavvy Inc.', product: 'Premium Wireless Headphones', quantity: 5, total: '$999.95', type: 'Named' },
    { customer: 'Fitness Fanatics', product: 'Smart Fitness Tracker', quantity: 10, total: '$899.90', type: 'Named' },
    { customer: 'Coffee Lovers Co.', product: 'Portable Espresso Maker', quantity: 8, total: '$1036.00', type: 'Named' },
    { customer: 'Default Customer #5', product: 'Smart Fitness Tracker', quantity: 1, total: '$89.99', type: 'Default' },
    { customer: 'Gadget Gurus', product: 'Premium Wireless Headphones', quantity: 3, total: '$599.97', type: 'Named' },
];

export const customerPaymentTransactions = [
    { customer: 'Acme Corp', method: 'Credit Card', value: 2500, type: 'Named' },
    { customer: 'Stark Industries', method: 'Bank Transfer', value: 8500, type: 'Named' },
    { customer: 'Wayne Enterprises', method: 'Credit Card', value: 3000, type: 'Named' },
    { customer: 'Cyberdyne Systems', method: 'PayPal', value: 1200, type: 'Named' },
    { customer: 'Default Customer #6', method: 'Apple Pay', value: 150, type: 'Default' },
    { customer: 'Globex Corporation', method: 'Apple Pay', value: 800, type: 'Named' },
    { customer: 'Soylent Corp', method: 'PayPal', value: 950, type: 'Named' },
    { customer: 'Ollivander\'s Wand Shop', method: 'Credit Card', value: 450, type: 'Named' },
    { customer: 'Initech', method: 'Apple Pay', value: 600, type: 'Named' },
    { customer: 'Aperture Science', method: 'Credit Card', value: 1800, type: 'Named' },
    { customer: 'Gekko & Co', method: 'Bank Transfer', value: 15000, type: 'Named' },
    { customer: 'Default Customer #7', method: 'PayPal', value: 75, type: 'Default' },
    { customer: 'Spacely Sprockets', method: 'PayPal', value: 750, type: 'Named' },
];

// New data for the enhanced Payment Method Widget
export const paymentMethodSummaryData = [
  { method: 'Credit Card', customers: 85, orders: 210, totalValue: 185000 },
  { method: 'PayPal', customers: 42, orders: 95, totalValue: 78000 },
  { method: 'Bank Transfer', customers: 15, orders: 30, totalValue: 120000 },
  { method: 'Apple Pay', customers: 60, orders: 150, totalValue: 45000 },
];

export const frequentCustomersData = [
    { customer: 'Morning Brews', 'frequent time': 'Morning (8-11am)', 'frequent day': 'Monday', 'total orders': 15, type: 'Named' },
    { customer: 'Lunch Rushers', 'frequent time': 'Afternoon (12-2pm)', 'frequent day': 'Friday', 'total orders': 22, type: 'Named' },
    { customer: 'Weekend Shoppers', 'frequent time': 'Weekend', 'frequent day': 'Saturday', 'total orders': 18, type: 'Named' },
    { customer: 'Evening Cravers', 'frequent time': 'Evening (6-8pm)', 'frequent day': 'Thursday', 'total orders': 12, type: 'Named' },
];

export const customersByAddressData = [
    { customername: 'John Smith', address: '123 Main St', city: 'Anytown', state: 'CA', zipcode: '12345', type: 'Named' },
    { customername: 'Jane Doe', address: '456 Oak Ave', city: 'Someville', state: 'NY', zipcode: '67890', type: 'Named' },
    { customername: 'Default Customer #8', address: 'N/A', city: 'Anytown', state: 'CA', zipcode: '12345', type: 'Default' },
    { customername: 'Peter Jones', address: '789 Pine Ln', city: 'Metropolis', state: 'IL', zipcode: '54321', type: 'Named' },
];

// New data for Customers by Order Type widget
export const customersByOrderTypeData = [
  { type: 'Dine In', namedCustomers: 1500, defaultCustomers: 2800, orders: 6500, totalValue: 550000 },
  { type: 'Takeaway', namedCustomers: 800, defaultCustomers: 1200, orders: 3500, totalValue: 280000 },
  { type: 'Delivery', namedCustomers: 1800, defaultCustomers: 400, orders: 3200, totalValue: 950000 },
  { type: 'Pickup', namedCustomers: 350, defaultCustomers: 150, orders: 1300, totalValue: 170000 },
];

// POS Dashboard Data
// FIX: Replaced JSX syntax with React.createElement to fix TypeScript errors in a .ts file.
export const posKpis: KpiData[] = [
    { title: 'Total POS Transactions', value: '24,890', change: '+5.4%', changeType: 'increase', icon: React.createElement(PosIcon) },
    { title: 'Avg. Transaction Value', value: '$45.60', change: '-1.2%', changeType: 'decrease', icon: React.createElement(PosIcon) },
    { title: 'Total In-Store Sales', value: '$1.13M', change: '+4.2%', changeType: 'increase', icon: React.createElement(PosIcon) },    
    { title: 'Items per Transaction', value: '3.1', change: '+0.1', changeType: 'increase', icon: React.createElement(PosIcon) },
    { title: 'Transactions/Hour', value: '28', change: '+2', changeType: 'increase', icon: React.createElement(PosIcon) },
    { title: 'Repeat Customer Rate', value: '42%', change: '+3%', changeType: 'increase', icon: React.createElement(PosIcon) },
];

export const posProductHeatmapData = [
    { category: 'Coffee', '8am-11am': 240, '11am-2pm': 180, '2pm-5pm': 150, '5pm-8pm': 90 },
    { category: 'Pastries', '8am-11am': 190, '11am-2pm': 120, '2pm-5pm': 80, '5pm-8pm': 40 },
    { category: 'Sandwiches', '8am-11am': 50, '11am-2pm': 210, '2pm-5pm': 130, '5pm-8pm': 60 },
    { category: 'Merchandise', '8am-11am': 30, '11am-2pm': 60, '2pm-5pm': 70, '5pm-8pm': 50 },
];

export const posRefundsData = [
    { id: 'REF-001', branch: 'Downtown', cashier: 'John Doe', value: '$48.50', reason: 'Customer dissatisfaction', pos: 'dt-main-1' },
    { id: 'REF-002', branch: 'Uptown', cashier: 'Mike Ross', value: '$22.00', reason: 'Wrong item', pos: 'up-main-1' },
    { id: 'REF-003', branch: 'Downtown', cashier: 'Jane Smith', value: '$15.75', reason: 'Product defect', pos: 'dt-drive-1' },
    { id: 'REF-004', branch: 'Westside', cashier: 'Alex Ray', value: '$35.00', reason: 'Duplicate transaction', pos: 'ws-main-1' },
];

export const cashierData = [
    { cashier: 'John Doe', branch: 'Downtown', transactions: 340, avgsale: '$48.50', refunds: 5, pos: 'dt-main-1' },
    { cashier: 'Jane Smith', branch: 'Downtown', transactions: 280, avgsale: '$52.10', refunds: 2, pos: 'dt-drive-1' },
    { cashier: 'Mike Ross', branch: 'Uptown', transactions: 310, avgsale: '$42.30', refunds: 8, pos: 'up-main-1' },
    { cashier: 'Alex Ray', branch: 'Westside', transactions: 250, avgsale: '$47.80', refunds: 3, pos: 'ws-main-1' },
    { cashier: 'Sara Connor', branch: 'Eastside', transactions: 290, avgsale: '$44.00', refunds: 4, pos: 'es-main-1' },
];

export const posProfitabilityByBranchData = [
    { name: 'Downtown', sales: 400000, cost: 280000, margin: 30 },
    { name: 'Uptown', sales: 300000, cost: 220000, margin: 26.7 },
    { name: 'Westside', sales: 250000, cost: 190000, margin: 24 },
    { name: 'Eastside', sales: 200000, cost: 160000, margin: 20 },
];

export const posLoyaltyData = [
    { customer: 'Laura Wilson', joindate: '2022-05-20', tier: 'Gold', points: 1520, totalspent: 2300, type: 'Named' },
    { customer: 'James Miller', joindate: '2023-01-10', tier: 'Silver', points: 850, totalspent: 1150, type: 'Named' },
    { customer: 'Default Customer #9', joindate: 'N/A', tier: 'N/A', points: 0, totalspent: 45, type: 'Default' },
    { customer: 'Sophia Davis', joindate: '2022-09-01', tier: 'Silver', points: 980, totalspent: 1400, type: 'Named' },
    { customer: 'Michael Brown', joindate: '2023-03-15', tier: 'Bronze', points: 450, totalspent: 650, type: 'Named' },
];


// Ecommerce Dashboard Data
// FIX: Replaced JSX syntax with React.createElement to fix TypeScript errors in a .ts file.
export const ecommerceKpis: KpiData[] = [
    { title: 'Total Online Sales', value: '$4.8M', change: '+15.2%', changeType: 'increase', icon: React.createElement(EcommerceIcon) },
    { title: 'Conversion Rate', value: '3.4%', change: '+0.5%', changeType: 'increase', icon: React.createElement(EcommerceIcon) },
    { title: 'Average Order Value', value: '$125.50', change: '-$2.30', changeType: 'decrease', icon: React.createElement(EcommerceIcon) },
    { title: 'Cart Abandonment', value: '68%', change: '-3%', changeType: 'decrease', icon: React.createElement(EcommerceIcon) },
];

export const ecommerceSalesByCategoryData = [
    { name: 'Electronics', sales: 1200000 },
    { name: 'Apparel', sales: 900000 },
    { name: 'Home Goods', sales: 750000 },
    { name: 'Books', sales: 450000 },
    { name: 'Other', sales: 300000 },
];

export const ecommerceMonthlySalesData = [
    { month: 'Jan', sales: 380000 },
    { month: 'Feb', sales: 350000 },
    { month: 'Mar', sales: 420000 },
    { month: 'Apr', sales: 450000 },
    { month: 'May', sales: 480000 },
    { month: 'Jun', sales: 510000 },
];

export const ecommerceSalesLast7DaysData = [
    { day: 'Monday', sales: 12000 },
    { day: 'Tuesday', sales: 15000 },
    { day: 'Wednesday', sales: 13000 },
    { day: 'Thursday', sales: 17000 },
    { day: 'Friday', sales: 22000 },
    { day: 'Saturday', sales: 25000 },
    { day: 'Sunday', sales: 18000 },
];

export const ecommerceSalespersonKpisData = [
    { salesperson: 'Alice', sales: '$55,000', orders: 120, conversion: '4.5%' },
    { salesperson: 'Bob', sales: '$48,000', orders: 110, conversion: '4.2%' },
    { salesperson: 'Charlie', sales: '$62,000', orders: 150, conversion: '5.0%' },
];

export const ecommerceTopCustomersData = [
    { customer: 'Customer A', totalspent: 15000, orders: 50, type: 'Named' },
    { customer: 'Customer B', totalspent: 12500, orders: 45, type: 'Named' },
    { customer: 'Default Customer #10', totalspent: 11800, orders: 3, type: 'Default' },
    { customer: 'Customer C', totalspent: 11000, orders: 40, type: 'Named' },
];

export const ecommerceSalesDetailsData = [
    { id: 'ORD-001', customer: 'Customer A', date: '2023-10-26', product: 'Product X', quantity: 2, price: '$100', total: '$200' },
    { id: 'ORD-002', customer: 'Customer B', date: '2023-10-26', product: 'Product Y', quantity: 1, price: '$150', total: '$150' },
];

export const ecommerceUnsaleableProductsData = [
    { product: 'Product Z', sku: 'PZ-001', quantity: 10, reason: 'Damaged' },
    { product: 'Product W', sku: 'PW-002', quantity: 5, reason: 'Expired' },
];

export const ecommerceProductDetailsData: ProductDetails[] = [
    {
      id: 'PROD-001',
      name: 'Premium Wireless Headphones',
      sku: 'PWH-001',
      stock: 150,
      price: 199.99,
      salesHistory: [
        { month: 'Jan', units: 50 },
        { month: 'Feb', units: 65 },
        { month: 'Mar', units: 80 },
        { month: 'Apr', units: 75 },
        { month: 'May', units: 90 },
        { month: 'Jun', units: 110 },
      ],
    },
    {
      id: 'PROD-002',
      name: 'Smart Fitness Tracker',
      sku: 'SFT-002',
      stock: 220,
      price: 89.99,
      salesHistory: [
        { month: 'Jan', units: 120 },
        { month: 'Feb', units: 130 },
        { month: 'Mar', units: 150 },
        { month: 'Apr', units: 140 },
        { month: 'May', units: 160 },
        { month: 'Jun', units: 180 },
      ],
    },
    {
      id: 'PROD-003',
      name: 'Portable Espresso Maker',
      sku: 'PEM-003',
      stock: 80,
      price: 129.50,
      salesHistory: [
        { month: 'Jan', units: 20 },
        { month: 'Feb', units: 25 },
        { month: 'Mar', units: 35 },
        { month: 'Apr', units: 40 },
        { month: 'May', units: 50 },
        { month: 'Jun', units: 45 },
      ],
    }
];


// Advanced Dashboard Data
// FIX: Replaced JSX syntax with React.createElement to fix TypeScript errors in a .ts file.
export const advancedKpis: KpiData[] = [
    { title: 'Sales Forecast (Next 30d)', value: '$2.5M', change: '+3.0%', changeType: 'increase', icon: React.createElement(AdvancedIcon) },
    { title: 'Customer Churn Risk', value: '8.5%', change: '+1.2%', changeType: 'increase', icon: React.createElement(AdvancedIcon) },
    { title: 'Market Share', value: '15.2%', change: '+0.4%', changeType: 'increase', icon: React.createElement(AdvancedIcon) },
    { title: 'Inventory Turnover', value: '4.2', change: '-0.1', changeType: 'decrease', icon: React.createElement(AdvancedIcon) },
];

export const forecastData = [
    { name: 'Week 1', sales: 500000, forecast: 520000 },
    { name: 'Week 2', sales: 530000, forecast: 540000 },
    { name: 'Week 3', sales: 510000, forecast: 530000 },
    { name: 'Week 4', sales: 540000, forecast: 550000 },
];

// CEO Report V2 Dashboard Data
export const ceoV2SummaryKpis = {
    growth: { title: 'YoY Sales', currentValue: '$1.85M', lastYearValue: '$1.56M', trend: [5, 6, 8, 7, 9, 10] },
    topCategory: { title: 'Top Category', currentValue: 'Electronics', lastYearValue: 'Apparel', meta: '$1.2M Sales' },
    refundRate: { title: 'Refund Rate', currentValue: '2.1%', lastYearValue: '1.9%' },
    topChannel: { title: 'Top Channel', currentValue: 'Online Store', lastYearValue: 'Online Store', meta: '65% of Sales' },
    topBranch: { title: 'Top Branch', currentValue: 'Downtown', lastYearValue: 'Uptown', meta: '$400k Sales' },
    topEmployee: { title: 'Top Employee', currentValue: 'Charlie', lastYearValue: 'Alice', meta: '$62k Sales' },
    avgSellingPrice: { title: 'Avg. Selling Price', currentValue: '$89.90', lastYearValue: '$85.20', trend: [85, 86, 88, 87, 89, 90] },
    profitability: { title: 'Gross Profitability', currentValue: '41.0%', lastYearValue: '39.8%' },
};

export const salesDetailsYoYData = [
    { id: 'ORD-001', date: '2024-07-15', customer: 'Customer A', total: 250, totalLastYear: 220, refund: 0 },
    { id: 'ORD-002', date: '2024-07-15', customer: 'Customer B', total: 150, totalLastYear: 160, refund: 20 },
    { id: 'ORD-003', date: '2024-07-14', customer: 'Customer C', total: 500, totalLastYear: 450, refund: 0 },
    { id: 'ORD-004', date: '2024-07-14', customer: 'Customer D', total: 80, totalLastYear: 75, refund: 0 },
    { id: 'ORD-005', date: '2024-07-13', customer: 'Customer E', total: 320, totalLastYear: 300, refund: 0 },
];

export const salesQuantityYoYData = [
    { name: 'Jan', 'This Year': 4000, 'Last Year': 3500 },
    { name: 'Feb', 'This Year': 3000, 'Last Year': 2800 },
    { name: 'Mar', 'This Year': 5000, 'Last Year': 4200 },
    { name: 'Apr', 'This Year': 4800, 'Last Year': 4500 },
    { name: 'May', 'This Year': 5500, 'Last Year': 5100 },
    { name: 'Jun', 'This Year': 6000, 'Last Year': 5400 },
];

export const salesByCategoryYoYData = [
    { name: 'Electronics', 'This Year': 1200000, 'Last Year': 1000000 },
    { name: 'Apparel', 'This Year': 900000, 'Last Year': 850000 },
    { name: 'Home Goods', 'This Year': 750000, 'Last Year': 780000 },
    { name: 'Books', 'This Year': 450000, 'Last Year': 400000 },
    { name: 'Coffee', 'This Year': 650000, 'Last Year': 550000 },
];

export const saleableProductsData = [
    { product: 'Premium Wireless Headphones', sku: 'PWH-001', stock: 150, price: '$199.99' },
    { product: 'Smart Fitness Tracker', sku: 'SFT-002', stock: 220, price: '$89.99' },
    { product: 'Portable Espresso Maker', sku: 'PEM-003', stock: 80, price: '$129.50' },
    { product: 'Organic Coffee Beans', sku: 'OCB-001', stock: 300, price: '$14.99' },
];

export const employeeSalesReportData = [
    { employee: 'Charlie', sales: 62000, orders: 150, 'avg deal size': 413, salesLastYear: 55000 },
    { employee: 'Alice', sales: 55000, orders: 120, 'avg deal size': 458, salesLastYear: 50000 },
    { employee: 'Bob', sales: 48000, orders: 110, 'avg deal size': 436, salesLastYear: 49000 },
    { employee: 'Diana', sales: 45000, orders: 100, 'avg deal size': 450, salesLastYear: 42000 },
];

export const customerTagsData = [
    { tag: 'VIP', customers: 50, totalSales: 500000 },
    { tag: 'New Customer', customers: 1200, totalSales: 850000 },
    { tag: 'Repeat Customer', customers: 4500, totalSales: 2500000 },
    { tag: 'At Risk', customers: 250, totalSales: 150000 },
    { tag: 'High Spender', customers: 150, totalSales: 1200000 },
];

export const ceoV2SalesByChannelData = [
    { channel: 'Online Store', salesThisYear: 1200000, refundThisYear: 25000, salesLastYear: 1000000, refundLastYear: 20000 },
    { channel: 'Direct Sales', salesThisYear: 800000, refundThisYear: 15000, salesLastYear: 750000, refundLastYear: 12000 },
    { channel: 'Resellers', salesThisYear: 650000, refundThisYear: 8000, salesLastYear: 600000, refundLastYear: 7500 },
    { channel: 'Marketplace', salesThisYear: 450000, refundThisYear: 12000, salesLastYear: 480000, refundLastYear: 15000 },
    { channel: 'In-Store POS', salesThisYear: 1130000, refundThisYear: 18000, salesLastYear: 950000, refundLastYear: 16500 },
    { channel: 'Corporate Sales', salesThisYear: 720000, refundThisYear: 5000, salesLastYear: 680000, refundLastYear: 4500 },
];

export const hourlySalesData = [
    { hour: '0-1', sales: 0, orders: 0 }, { hour: '1-2', sales: 0, orders: 0 },
    { hour: '2-3', sales: 0, orders: 0 }, { hour: '3-4', sales: 0, orders: 0 },
    { hour: '4-5', sales: 0, orders: 0 }, { hour: '5-6', sales: 50.25, orders: 2 },
    { hour: '6-7', sales: 150.75, orders: 5 }, { hour: '7-8', sales: 450.50, orders: 18 },
    { hour: '8-9', sales: 800.00, orders: 35 }, { hour: '9-10', sales: 950.25, orders: 42 },
    { hour: '10-11', sales: 1100.50, orders: 50 }, { hour: '11-12', sales: 1500.00, orders: 65 },
    { hour: '12-13', sales: 2200.75, orders: 90 }, { hour: '13-14', sales: 1800.25, orders: 80 },
    { hour: '14-15', sales: 1600.00, orders: 75 }, { hour: '15-16', sales: 1400.50, orders: 68 },
    { hour: '16-17', sales: 1300.75, orders: 62 }, { hour: '17-18', sales: 1650.00, orders: 78 },
    { hour: '18-19', sales: 1200.25, orders: 55 }, { hour: '19-20', sales: 900.00, orders: 40 },
    { hour: '20-21', sales: 600.50, orders: 28 }, { hour: '21-22', sales: 400.75, orders: 19 },
    { hour: '22-23', sales: 200.00, orders: 10 }, { hour: '23-0', sales: 50.25, orders: 3 },
];

// CRM Leads Dashboard Data
export const crmKpis = [
    { title: 'New Leads', value: '850', change: '+15%', changeType: 'increase', icon: React.createElement(CrmIcon) },
    { title: 'Qualified Leads', value: '420', change: '+12%', changeType: 'increase', icon: React.createElement(CrmIcon) },
    { title: 'Converted (30d)', value: '95', change: '+8%', changeType: 'increase', icon: React.createElement(CrmIcon) },
    { title: 'Lost Leads %', value: '18%', change: '-2%', changeType: 'decrease', icon: React.createElement(CrmIcon) },
    { title: 'Avg. Lead Age', value: '25 days', change: '+2 days', changeType: 'increase', icon: React.createElement(CrmIcon) },
    { title: 'Pipeline Value', value: '$2.1M', change: '+250k', changeType: 'increase', icon: React.createElement(CrmIcon) },
];

export const leadCreationTrendData = [
    { name: 'Jan', 'This Year': 400, 'Last Year': 350 },
    { name: 'Feb', 'This Year': 300, 'Last Year': 280 },
    { name: 'Mar', 'This Year': 500, 'Last Year': 420 },
    { name: 'Apr', 'This Year': 480, 'Last Year': 450 },
    { name: 'May', 'This Year': 550, 'Last Year': 510 },
    { name: 'Jun', 'This Year': 600, 'Last Year': 540 },
];

export const leadBySourceData = [
    { name: 'Website', leads: 450 },
    { name: 'Referral', leads: 250 },
    { name: 'LinkedIn', leads: 180 },
    { name: 'Cold Call', leads: 90 },
    { name: 'Trade Show', leads: 120 },
];

export const leadFunnelData = [
    { stage: 'New', count: 850 },
    { stage: 'Qualified', count: 420 },
    { stage: 'Proposal', count: 180 },
    { stage: 'Won', count: 95 },
];

export const revenueBySourceData = [
    { name: 'Website', revenue: 950000 },
    { name: 'Referral', revenue: 620000 },
    { name: 'LinkedIn', revenue: 350000 },
    { name: 'Cold Call', revenue: 80000 },
    { name: 'Trade Show', revenue: 150000 },
];

export const lostLeadsByReasonData = [
    { name: 'Price', count: 45, value: 250000 },
    { name: 'Late Response', count: 22, value: 180000 },
    { name: 'Competitor', count: 35, value: 210000 },
    { name: 'No Budget', count: 18, value: 150000 },
    { name: 'Other', count: 10, value: 90000 },
];

export const topLeadSourcesData = [
    { source: 'Website', leads: 450, conversion: '22%', avgrevenue: '$2,111' },
    { source: 'Referral', leads: 250, conversion: '35%', avgrevenue: '$2,480' },
    { source: 'LinkedIn', leads: 180, conversion: '18%', avgrevenue: '$1,944' },
    { source: 'Trade Show', leads: 120, conversion: '15%', avgrevenue: '$1,250' },
    { source: 'Cold Call', leads: 90, conversion: '8%', avgrevenue: '$889' },
];
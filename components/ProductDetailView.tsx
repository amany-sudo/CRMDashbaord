import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ProductDetails } from '../types';

interface ProductDetailViewProps {
  product: ProductDetails;
}

const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product }) => {
  return (
    <div className="bg-card rounded-xl flex flex-col lg:flex-row gap-6">
      {/* Product Info */}
      <div className="lg:w-1/3">
        <h3 className="text-xl font-bold text-text-primary mb-4">{product.name}</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between border-b py-2">
            <span className="font-medium text-text-secondary">SKU</span>
            <span className="font-semibold text-text-primary bg-slate-100 px-2 py-1 rounded">{product.sku}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span className="font-medium text-text-secondary">Current Stock</span>
            <span className="font-semibold text-text-primary">{product.stock} units</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span className="font-medium text-text-secondary">Price</span>
            <span className="font-semibold text-text-primary">${product.price.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Sales History Chart */}
      <div className="flex-grow lg:w-2/3 h-64 lg:h-auto">
        <h4 className="text-md font-semibold text-text-primary mb-2">Monthly Sales (Units)</h4>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={product.salesHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `${value} units`} />
            <Bar dataKey="units" fill="#244293" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProductDetailView;
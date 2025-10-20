

import React from 'react';
import { KpiData } from '../types';
import { TrendUpIcon, TrendDownIcon } from './icons';

const KpiCard: React.FC<KpiData> = ({ title, value, change, changeType, icon }) => {
  const isIncrease = changeType === 'increase';
  return (
    <div className="bg-card p-6 rounded-xl shadow-sm border border-slate-200 flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-text-secondary">{title}</p>
        <p className="text-3xl font-bold text-text-primary mt-2">{value}</p>
        {change && (
          <div className="flex items-center mt-2">
            <span className={`flex items-center text-sm font-semibold ${isIncrease ? 'text-green-500' : 'text-red-500'}`}>
              {isIncrease ? <TrendUpIcon className="w-4 h-4 mr-1" /> : <TrendDownIcon className="w-4 h-4 mr-1" />}
              {change}
            </span>
            <span className="text-xs text-text-secondary ml-1">vs last month</span>
          </div>
        )}
      </div>
      <div className="bg-indigo-100 text-brand-primary p-3 rounded-full">
        {/* FIX: Removed unnecessary type cast. The type is now correctly inferred from the updated KpiData interface. */}
        {React.cloneElement(icon, { className: 'w-6 h-6' })}
      </div>
    </div>
  );
};

export default KpiCard;


import React from 'react';
import { ExportIcon } from './icons';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children }) => {
  return (
    <div className="bg-card p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        <div className="flex items-center space-x-2">
            <button className="text-text-secondary hover:text-brand-primary">
                <ExportIcon className="w-5 h-5" />
            </button>
        </div>
      </div>
      <div className="flex-grow w-full h-80">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;

import React from 'react';

const WidgetSkeleton: React.FC = () => {
  return (
    <div className="bg-card p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-6 bg-slate-200 rounded w-1/3"></div>
        <div className="h-8 bg-slate-200 rounded w-1/4"></div>
      </div>
      <div className="flex-grow bg-slate-200 rounded-md"></div>
    </div>
  );
};

export default WidgetSkeleton;

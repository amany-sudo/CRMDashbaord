import React, { useState } from 'react';
import { TableIcon, ChartBarIcon, KanbanIcon, ExportIcon, InfoIcon, DownloadIcon } from './icons';

type ViewType = 'table' | 'chart' | 'kanban';

interface DataViewContainerProps {
  title: string;
  tableContent: React.ReactNode;
  chartContent?: React.ReactNode;
  kanbanContent?: React.ReactNode;
  summaryContent?: React.ReactNode;
  isPrecomputed?: boolean;
  isAsyncReport?: boolean;
  initialView?: ViewType;
}

const DataViewContainer: React.FC<DataViewContainerProps> = ({ title, tableContent, chartContent, kanbanContent, summaryContent, isPrecomputed, isAsyncReport, initialView = 'table' }) => {
  const [activeView, setActiveView] = useState<ViewType>(initialView);
  const [reportState, setReportState] = useState<'idle' | 'generating' | 'ready'>('idle');
  const [progress, setProgress] = useState(0);

  const viewOptions: { id: ViewType; icon: React.FC<{className?: string}>; disabled?: boolean }[] = [
    { id: 'table', icon: TableIcon },
    { id: 'chart', icon: ChartBarIcon, disabled: !chartContent },
    { id: 'kanban', icon: KanbanIcon, disabled: !kanbanContent },
  ];

  const handleGenerateReport = () => {
    setReportState('generating');
    setProgress(0);
    const interval = setInterval(() => {
        setProgress(oldProgress => {
            if (oldProgress >= 100) {
                clearInterval(interval);
                setReportState('ready');
                return 100;
            }
            return oldProgress + 10;
        });
    }, 300);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'chart':
        return chartContent;
      case 'kanban':
        return kanbanContent || <div className="flex items-center justify-center h-full text-text-secondary">View not available.</div>;
      case 'table':
      default:
        return tableContent;
    }
  };

  const renderAsyncReportUI = () => {
    if (!isAsyncReport) return null;

    switch (reportState) {
        case 'idle':
            return <button onClick={handleGenerateReport} className="text-sm bg-slate-100 hover:bg-slate-200 text-text-secondary px-3 py-1 rounded-md">Generate Heavy Report</button>;
        case 'generating':
            return (
                <div className="w-40">
                    <div className="text-xs text-text-secondary mb-1">Generating... {progress}%</div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                        <div className="bg-brand-primary h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
            );
        case 'ready':
            return <a href="#" onClick={(e) => { e.preventDefault(); setReportState('idle'); }} className="flex items-center text-sm bg-green-100 hover:bg-green-200 text-green-700 px-3 py-1 rounded-md font-semibold"><DownloadIcon className="w-4 h-4 mr-1.5" /> Download Report</a>;
    }
  };

  return (
    <div className="bg-card p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
      <div className="flex items-start justify-between flex-wrap gap-y-4 mb-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
            {isPrecomputed && (
                <div className="group relative flex items-center">
                    <InfoIcon className="w-5 h-5 text-blue-500 cursor-pointer" />
                    <span className="absolute bottom-full mb-2 w-48 bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none left-1/2 -translate-x-1/2 z-10">
                        This widget's data is pre-computed nightly for faster loading.
                    </span>
                </div>
            )}
          </div>
          {summaryContent && <div>{summaryContent}</div>}
        </div>
        
        <div className="flex items-center space-x-4">
            {renderAsyncReportUI()}
            <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg">
                {viewOptions.map(option => (
                    <button
                    key={option.id}
                    onClick={() => !option.disabled && setActiveView(option.id)}
                    disabled={option.disabled}
                    className={`p-1.5 rounded-md transition-colors ${
                        activeView === option.id
                        ? 'bg-white text-brand-primary shadow-sm'
                        : 'text-text-secondary hover:bg-slate-200'
                    } ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                    <option.icon className="w-5 h-5" />
                    </button>
                ))}
                </div>
                <button className="text-text-secondary hover:text-brand-primary p-1.5 rounded-md hover:bg-slate-100" aria-label="Export data">
                    <ExportIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
      </div>
      <div className="flex-grow w-full min-h-[320px]">
        {renderContent()}
      </div>
    </div>
  );
};

export default DataViewContainer;
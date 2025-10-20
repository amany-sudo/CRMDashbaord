import React, { useState, useEffect, useRef } from 'react';
import { FilterIcon } from './icons';
import { mockBranches, mockChannels, mockAreas, mockPosChannels, mockPosConfigs, mockSalesTeams, mockLeadSources } from '../constants';
import { DashboardFiltersState, DashboardTemplate, Period } from '../types';

interface DashboardFiltersProps {
  filters: DashboardFiltersState;
  onFiltersChange: (filters: DashboardFiltersState) => void;
  config?: DashboardTemplate['filterConfig'];
  isEmbedded?: boolean;
}

const periodPresets = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last90days', label: 'Last 90 Days' },
    { value: 'custom', label: 'Custom Range...' },
];

const getDefaultDatesFromPeriod = (period: Period) => {
    const today = new Date();
    let fromDate = new Date();
    
    switch(period.value) {
        case 'last7days':
            fromDate.setDate(today.getDate() - 7);
            break;
        case 'last90days':
            fromDate.setDate(today.getDate() - 90);
            break;
        case 'last30days':
        default:
            fromDate.setDate(today.getDate() - 30);
            break;
    }
    return {
        from: fromDate.toISOString().split('T')[0],
        to: today.toISOString().split('T')[0]
    }
}

const DashboardFilters: React.FC<DashboardFiltersProps> = ({ filters, onFiltersChange, config, isEmbedded = false }) => {
    const { from: initialFrom, to: initialTo } = getDefaultDatesFromPeriod(filters.period);
    const [startDate, setStartDate] = useState(filters.period.from || initialFrom);
    const [endDate, setEndDate] = useState(filters.period.to || initialTo);

    const [isPosDropdownOpen, setIsPosDropdownOpen] = useState(false);
    const posDropdownRef = useRef<HTMLDivElement>(null);

    const isPosChannel = mockPosChannels.includes(filters.channel);

    useEffect(() => {
        if (!isPosChannel && filters.pos?.length > 0) {
            onFiltersChange({ ...filters, pos: [] });
        }
    }, [isPosChannel, filters.channel]);

    useEffect(() => {
        if (filters.period.type === 'preset') {
            const { from, to } = getDefaultDatesFromPeriod(filters.period);
            setStartDate(from);
            setEndDate(to);
        } else {
            setStartDate(filters.period.from || '');
            setEndDate(filters.period.to || '');
        }
    }, [filters.period]);

     useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (posDropdownRef.current && !posDropdownRef.current.contains(event.target as Node)) {
                setIsPosDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    
    const handlePeriodPresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        if (value === 'custom') {
            onFiltersChange({ ...filters, period: { type: 'custom', value: 'custom' }});
        } else {
            onFiltersChange({ ...filters, period: { type: 'preset', value }});
        }
    };

    const handleDateChange = (field: 'from' | 'to', value: string) => {
        if (field === 'from') setStartDate(value);
        if (field === 'to') setEndDate(value);
        onFiltersChange({
            ...filters,
            period: {
                type: 'custom',
                value: 'custom',
                from: field === 'from' ? value : startDate,
                to: field === 'to' ? value : endDate,
            },
        });
    };

    const handlePosSelection = (posId: string) => {
        const newSelection = filters.pos.includes(posId)
            ? filters.pos.filter(id => id !== posId)
            : [...filters.pos, posId];
        onFiltersChange({ ...filters, pos: newSelection });
    };

    const renderPosFilter = () => (
        <div className="relative" ref={posDropdownRef}>
            <label htmlFor="pos" className="text-sm font-medium text-text-secondary">POS Terminal</label>
            <div className="mt-1">
                <button type="button" onClick={() => setIsPosDropdownOpen(!isPosDropdownOpen)} className="relative w-full cursor-default rounded-md border border-slate-300 bg-white py-2 pl-3 pr-10 text-left shadow-sm focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary sm:text-sm min-h-[42px]">
                    <span className="flex flex-wrap gap-1">
                        {filters.pos?.length === 0 && <span className="text-gray-500">Select POS...</span>}
                        {filters.pos?.map(posId => {
                            const pos = mockPosConfigs.find(p => p.id === posId);
                            return (
                                <span key={posId} className="bg-brand-primary text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center">
                                    {pos?.name}
                                    <button onClick={(e) => { e.stopPropagation(); handlePosSelection(posId); }} className="ml-1.5 text-white hover:text-gray-200 focus:outline-none">&times;</button>
                                </span>
                            );
                        })}
                    </span>
                    <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 flex items-center pr-2"><svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a.75.75 0 01.53.22l3.5 3.5a.75.75 0 01-1.06 1.06L10 4.81 7.03 7.78a.75.75 0 01-1.06-1.06l3.5-3.5A.75.75 0 0110 3zm-3.5 9.5a.75.75 0 011.06 0L10 15.19l2.97-2.97a.75.75 0 011.06 1.06l-3.5 3.5a.75.75 0 01-1.06 0l-3.5-3.5a.75.75 0 010-1.06z" clipRule="evenodd" /></svg></span>
                </button>
                {isPosDropdownOpen && (
                    <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                        {mockPosConfigs.map(pos => (
                            <li key={pos.id} onClick={() => handlePosSelection(pos.id)} className="text-gray-900 relative cursor-pointer select-none py-2 pl-3 pr-9 hover:bg-slate-100 flex items-center">
                                <input type="checkbox" checked={filters.pos?.includes(pos.id)} readOnly className="h-4 w-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary cursor-pointer" />
                                <span className="ml-3 block truncate">{pos.name}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );

    const renderFilter = (filterName: keyof Omit<DashboardTemplate['filterConfig'], 'pos'>) => {
        if (!config || config[filterName] === 'hidden') return null;
        
        switch(filterName) {
            case 'period':
                return (
                    <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                        <label htmlFor="period-preset" className="text-sm font-medium text-text-secondary">Period</label>
                        <select
                            id="period-preset"
                            value={filters.period.value}
                            onChange={handlePeriodPresetChange}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm"
                        >
                            {periodPresets.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                        </select>
                        </div>
                        {filters.period.type === 'custom' && (
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                <label htmlFor="start-date" className="text-sm font-medium text-text-secondary">From</label>
                                <input type="date" id="start-date" value={startDate} onChange={(e) => handleDateChange('from', e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm" />
                                </div>
                                <div>
                                <label htmlFor="end-date" className="text-sm font-medium text-text-secondary">To</label>
                                <input type="date" id="end-date" value={endDate} onChange={(e) => handleDateChange('to', e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm" />
                                </div>
                            </div>
                        )}
                    </div>
                );
            case 'branch':
                return (
                    <div>
                    <label htmlFor="branch" className="text-sm font-medium text-text-secondary">Branch</label>
                    <select id="branch" value={filters.branch} onChange={e => onFiltersChange({...filters, branch: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm">
                        <option>All Branches</option>
                        {mockBranches.map(branch => <option key={branch}>{branch}</option>)}
                    </select>
                    </div>
                );
            case 'channel':
                return (
                    <div>
                    <label htmlFor="channel" className="text-sm font-medium text-text-secondary">Channel</label>
                    <select id="channel" value={filters.channel} onChange={e => onFiltersChange({...filters, channel: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm">
                        <option>All Channels</option>
                        {mockChannels.map(channel => <option key={channel}>{channel}</option>)}
                    </select>
                    </div>
                );
            case 'area':
                 return (
                    <div>
                    <label htmlFor="area" className="text-sm font-medium text-text-secondary">Area</label>
                    <select id="area" value={filters.area} onChange={e => onFiltersChange({...filters, area: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm">
                        <option>All Areas</option>
                        {mockAreas.map(area => <option key={area}>{area}</option>)}
                    </select>
                    </div>
                );
            case 'salesTeam':
                return (
                    <div>
                    <label htmlFor="salesTeam" className="text-sm font-medium text-text-secondary">Sales Team</label>
                    <select id="salesTeam" value={filters.salesTeam} onChange={e => onFiltersChange({...filters, salesTeam: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm">
                        <option>All Teams</option>
                        {mockSalesTeams.map(team => <option key={team}>{team}</option>)}
                    </select>
                    </div>
                );
            case 'leadSource':
                return (
                    <div>
                    <label htmlFor="leadSource" className="text-sm font-medium text-text-secondary">Lead Source</label>
                    <select id="leadSource" value={filters.leadSource} onChange={e => onFiltersChange({...filters, leadSource: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm">
                        <option>All Sources</option>
                        {mockLeadSources.map(source => <option key={source}>{source}</option>)}
                    </select>
                    </div>
                );
            case 'includeDefaultCustomers':
                 return (
                    <div className="flex items-end h-full">
                        <label htmlFor="include-default" className="flex items-center space-x-2 text-sm font-medium text-text-secondary cursor-pointer">
                            <input type="checkbox" id="include-default" checked={filters.includeDefaultCustomers} onChange={(e) => onFiltersChange({...filters, includeDefaultCustomers: e.target.checked})} className="h-4 w-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary" />
                            <span>Include Default Customers</span>
                        </label>
                    </div>
                 );
            default:
                return null;
        }
    };

    const containerClasses = isEmbedded 
        ? "p-4 rounded-xl border border-slate-200 bg-slate-50" 
        : "bg-card p-4 rounded-xl shadow-sm border border-slate-200";

  return (
    <div className={containerClasses}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-4 items-center">
        {!isEmbedded && (
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
                <h3 className="text-lg font-semibold text-text-primary flex items-center">
                    <FilterIcon className="w-5 h-5 mr-2" />
                    Filters
                </h3>
            </div>
        )}
        
        {renderFilter('period')}
        {renderFilter('branch')}
        {renderFilter('channel')}
        {config?.pos !== 'hidden' && isPosChannel && renderPosFilter()}
        {renderFilter('area')}
        {renderFilter('salesTeam')}
        {renderFilter('leadSource')}
        {renderFilter('includeDefaultCustomers')}

        <div className="flex items-end justify-end h-full lg:col-start-8">
            <button className="w-full lg:w-auto bg-brand-primary text-white py-2 px-4 rounded-md hover:bg-brand-primary-hover transition duration-300">Apply</button>
        </div>
      </div>
    </div>
  );
};

export default DashboardFilters;
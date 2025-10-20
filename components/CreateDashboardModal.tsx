import React, { useState, useRef, useEffect, useMemo } from 'react';
import { dashboardTemplates } from '../dashboardTemplates';
import { CustomDashboard, DashboardFiltersState, Period } from '../types';
import { mockAreas, mockBranches, mockChannels, mockLeadSources, mockPosChannels, mockPosConfigs, mockSalesTeams } from '../constants';

interface CreateDashboardModalProps {
  onClose: () => void;
  onCreate: (data: Omit<CustomDashboard, 'id'>) => void;
}

const periodPresets = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last90days', label: 'Last 90 Days' },
    { value: 'custom', label: 'Custom Range...' },
];

const CreateDashboardModal: React.FC<CreateDashboardModalProps> = ({ onClose, onCreate }) => {
    const [name, setName] = useState('');
    const [selectedTemplateId, setSelectedTemplateId] = useState<string>(dashboardTemplates[0].id);
    const [isTemplateDropdownOpen, setIsTemplateDropdownOpen] = useState(false);
    const [isPosDropdownOpen, setIsPosDropdownOpen] = useState(false);
    const templateDropdownRef = useRef<HTMLDivElement>(null);
    const posDropdownRef = useRef<HTMLDivElement>(null);
    
    const selectedTemplate = useMemo(() => dashboardTemplates.find(t => t.id === selectedTemplateId)!, [selectedTemplateId]);

    const [filters, setFilters] = useState<DashboardFiltersState>(selectedTemplate.defaultFilters);

    const isPosChannel = useMemo(() => mockPosChannels.includes(filters.channel), [filters.channel]);

    useEffect(() => {
        // Reset filters when template changes
        setFilters(selectedTemplate.defaultFilters);
    }, [selectedTemplate]);
    
    useEffect(() => {
        // Clear POS selection if channel is no longer a POS channel
        if (!isPosChannel && filters.pos?.length > 0) {
            setFilters(prev => ({ ...prev, pos: [] }));
        }
    }, [isPosChannel]);

    const handleFilterChange = <K extends keyof DashboardFiltersState>(key: K, value: DashboardFiltersState[K]) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handlePeriodPresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        const newPeriod: Period = { type: value === 'custom' ? 'custom' : 'preset', value };
        handleFilterChange('period', newPeriod);
    };

    const handlePosSelection = (posId: string) => {
        const newSelection = filters.pos.includes(posId)
            ? filters.pos.filter(id => id !== posId)
            : [...filters.pos, posId];
        handleFilterChange('pos', newSelection);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            alert("Dashboard name is required.");
            return;
        }
        onCreate({ name, templateId: selectedTemplateId, filters });
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (templateDropdownRef.current && !templateDropdownRef.current.contains(event.target as Node)) setIsTemplateDropdownOpen(false);
            if (posDropdownRef.current && !posDropdownRef.current.contains(event.target as Node)) setIsPosDropdownOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const filterSummary = Object.entries(filters)
        .map(([key, value]) => {
            const config = selectedTemplate.filterConfig[key as keyof typeof selectedTemplate.filterConfig];
            if (config === 'hidden' || !value) return null;
            if (key === 'pos' && Array.isArray(value) && value.length > 0) return `POS: ${value.length} selected`;
            if (key === 'period') {
                 const period = value as Period;
                 if (period.type === 'custom') {
                     return `Period: Custom`;
                 }
                 return `Period: ${periodPresets.find(p => p.value === period.value)?.label}`;
            }
            if (key === 'includeDefaultCustomers') return value ? 'Includes Default Customers' : null;
            if (typeof value === 'string' && value.startsWith('All')) return null;
            if (typeof value === 'string') {
                return `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`;
            }
            return null;
        })
        .filter(Boolean).join(' | ');

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-card rounded-xl shadow-2xl w-full max-w-3xl p-8 m-4" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-text-primary">Create New Dashboard</h2>
                    <button onClick={onClose} className="text-text-secondary hover:text-text-primary text-3xl font-light">&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="dashboard-name" className="text-sm font-medium text-text-secondary">1. Dashboard Name</label>
                                <input type="text" id="dashboard-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Q4 Marketing Dashboard" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" required />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-text-secondary">2. Select a Template</label>
                                <div className="relative mt-1" ref={templateDropdownRef}>
                                    <button type="button" className="relative w-full cursor-default rounded-md border border-slate-300 bg-white py-2 pl-3 pr-10 text-left shadow-sm focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary sm:text-sm" onClick={() => setIsTemplateDropdownOpen(!isTemplateDropdownOpen)}>
                                        <span className="flex items-center"><selectedTemplate.icon className="h-5 w-5 flex-shrink-0 text-gray-500" /><span className="ml-3 block truncate font-medium">{selectedTemplate.name}</span></span>
                                        <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 flex items-center pr-2"><svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a.75.75 0 01.53.22l3.5 3.5a.75.75 0 01-1.06 1.06L10 4.81 7.03 7.78a.75.75 0 01-1.06-1.06l3.5-3.5A.75.75 0 0110 3zm-3.5 9.5a.75.75 0 011.06 0L10 15.19l2.97-2.97a.75.75 0 011.06 1.06l-3.5 3.5a.75.75 0 01-1.06 0l-3.5-3.5a.75.75 0 010-1.06z" clipRule="evenodd" /></svg></span>
                                    </button>
                                    {isTemplateDropdownOpen && <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">{dashboardTemplates.map((t) => <li key={t.id} className="text-gray-900 relative cursor-default select-none py-2 pl-3 pr-9 hover:bg-slate-100" onClick={() => { setSelectedTemplateId(t.id); setIsTemplateDropdownOpen(false); }}><div className="flex items-center"><t.icon className="h-5 w-5 flex-shrink-0 text-gray-500" /><div className="ml-3"><p className="font-semibold block truncate">{t.name}</p><p className="text-xs text-text-secondary">{t.description}</p></div></div></li>)}</ul>}
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-text-secondary">3. Configure Filters</label>
                            <div className="mt-2 p-4 border border-slate-200 rounded-lg bg-slate-50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {selectedTemplate.filterConfig.period !== 'hidden' && (
                                    <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="period-preset" className="text-xs font-medium text-text-secondary">Period</label>
                                            <select id="period-preset" value={filters.period.value} onChange={handlePeriodPresetChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm">
                                                {periodPresets.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                                            </select>
                                        </div>
                                        {filters.period.type === 'custom' && <div className="grid grid-cols-2 gap-2"><input type="date" value={filters.period.from || ''} onChange={(e) => handleFilterChange('period', {...filters.period, from: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm" /><input type="date" value={filters.period.to || ''} onChange={(e) => handleFilterChange('period', {...filters.period, to: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm" /></div>}
                                    </div>
                                )}
                                {selectedTemplate.filterConfig.branch !== 'hidden' && <div><label htmlFor="branch" className="text-xs font-medium text-text-secondary">Branch</label><select id="branch" value={filters.branch} onChange={e => handleFilterChange('branch', e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm"><option>All Branches</option>{mockBranches.map(b => <option key={b}>{b}</option>)}</select></div>}
                                {selectedTemplate.filterConfig.channel !== 'hidden' && <div><label htmlFor="channel" className="text-xs font-medium text-text-secondary">Channel</label><select id="channel" value={filters.channel} onChange={e => handleFilterChange('channel', e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm"><option>All Channels</option>{mockChannels.map(c => <option key={c}>{c}</option>)}</select></div>}
                                {selectedTemplate.filterConfig.pos !== 'hidden' && isPosChannel && <div className="relative" ref={posDropdownRef}><label className="text-xs font-medium text-text-secondary">POS Terminal</label><div className="mt-1"><button type="button" onClick={() => setIsPosDropdownOpen(!isPosDropdownOpen)} className="relative w-full cursor-default rounded-md border border-slate-300 bg-white py-2 pl-3 pr-10 text-left shadow-sm focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary sm:text-sm min-h-[40px]"><span className="flex flex-wrap gap-1">{filters.pos.length === 0 && <span className="text-gray-500">Select POS...</span>}{filters.pos.map(posId => (<span key={posId} className="bg-brand-primary text-white text-xs font-semibold px-2 py-1 rounded-full">{mockPosConfigs.find(p => p.id === posId)?.name}</span>))}</span><span className="pointer-events-none absolute inset-y-0 right-0 ml-3 flex items-center pr-2"><svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a.75.75 0 01.53.22l3.5 3.5a.75.75 0 01-1.06 1.06L10 4.81 7.03 7.78a.75.75 0 01-1.06-1.06l3.5-3.5A.75.75 0 0110 3zm-3.5 9.5a.75.75 0 011.06 0L10 15.19l2.97-2.97a.75.75 0 011.06 1.06l-3.5 3.5a.75.75 0 01-1.06 0l-3.5-3.5a.75.75 0 010-1.06z" clipRule="evenodd" /></svg></span></button>{isPosDropdownOpen && (<ul className="absolute z-10 mt-1 max-h-40 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">{mockPosConfigs.map(pos => (<li key={pos.id} onClick={() => handlePosSelection(pos.id)} className="text-gray-900 relative cursor-pointer select-none py-2 pl-3 pr-9 hover:bg-slate-100 flex items-center"><input type="checkbox" checked={filters.pos.includes(pos.id)} readOnly className="h-4 w-4 rounded border-slate-300" /><span className="ml-3 block truncate">{pos.name}</span></li>))}</ul>)}</div></div>}
                                {selectedTemplate.filterConfig.area !== 'hidden' && <div><label htmlFor="area" className="text-xs font-medium text-text-secondary">Area</label><select id="area" value={filters.area} onChange={e => handleFilterChange('area', e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm"><option>All Areas</option>{mockAreas.map(a => <option key={a}>{a}</option>)}</select></div>}
                                {selectedTemplate.filterConfig.salesTeam !== 'hidden' && <div><label htmlFor="salesTeam" className="text-xs font-medium text-text-secondary">Sales Team</label><select id="salesTeam" value={filters.salesTeam} onChange={e => handleFilterChange('salesTeam', e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm"><option>All Teams</option>{mockSalesTeams.map(st => <option key={st}>{st}</option>)}</select></div>}
                                {selectedTemplate.filterConfig.leadSource !== 'hidden' && <div><label htmlFor="leadSource" className="text-xs font-medium text-text-secondary">Lead Source</label><select id="leadSource" value={filters.leadSource} onChange={e => handleFilterChange('leadSource', e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm"><option>All Sources</option>{mockLeadSources.map(ls => <option key={ls}>{ls}</option>)}</select></div>}
                                {selectedTemplate.filterConfig.includeDefaultCustomers !== 'hidden' && <div className="flex items-end"><label className="flex items-center space-x-2 text-sm font-medium text-text-secondary cursor-pointer"><input type="checkbox" checked={filters.includeDefaultCustomers} onChange={e => handleFilterChange('includeDefaultCustomers', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-brand-primary" /><span>Include Default Customers</span></label></div>}
                            </div>
                        </div>

                        <div className="text-xs text-text-secondary p-3 bg-slate-100 rounded-md">
                            <span className="font-semibold">Summary:</span> {filterSummary}
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end space-x-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-text-secondary rounded-md hover:bg-slate-300">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-brand-primary text-white rounded-md hover:bg-brand-primary-hover">Create Dashboard</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateDashboardModal;


import React from 'react';
import { RefreshIcon } from './icons';

interface HeaderProps {
    onRefresh: () => void;
    isRefreshing: boolean;
    autoRefreshInterval: number;
    onIntervalChange: (intervalInSeconds: number) => void;
}

const Header: React.FC<HeaderProps> = ({ onRefresh, isRefreshing, autoRefreshInterval, onIntervalChange }) => {
  return (
    <header className="h-20 bg-card border-b border-slate-200 flex items-center justify-between px-6">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
      </div>
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search..."
          className="hidden md:block w-64 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />

        <div className="hidden md:flex items-center space-x-2">
            <label htmlFor="auto-refresh" className="text-sm font-medium text-text-secondary whitespace-nowrap">Auto-refresh:</label>
            <select 
                id="auto-refresh" 
                value={autoRefreshInterval}
                onChange={(e) => onIntervalChange(Number(e.target.value))}
                className="block w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm"
            >
                <option value={0}>Off</option>
                <option value={300}>5 min</option>
                <option value={900}>15 min</option>
                <option value={1800}>30 min</option>
            </select>
        </div>

        <button 
            onClick={onRefresh} 
            disabled={isRefreshing}
            className="p-2 rounded-full text-text-secondary hover:bg-slate-100 flex items-center justify-center disabled:opacity-50 disabled:cursor-wait"
            aria-label="Refresh data"
        >
            <RefreshIcon className={`h-6 w-6 ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>

        <button className="p-2 rounded-full text-text-secondary hover:bg-slate-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;

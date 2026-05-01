// Top Header Bar — search, notifications, user profile
import { Search, Bell, Settings, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useState } from 'react';

export default function Header() {
  const { dispatch } = useApp();
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (e) => {
    setSearchValue(e.target.value);
    dispatch({ type: 'SET_FILTER', key: 'search', value: e.target.value });
  };

  return (
    <header className="h-14 bg-surface-raised/60 backdrop-blur-xl border-b border-border flex items-center justify-between px-6 sticky top-0 z-20">
      {/* Search */}
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          placeholder="Search feedback, issues, teams..."
          value={searchValue}
          onChange={handleSearch}
          className="input-field pl-10 py-1.5 text-sm bg-surface-overlay/50"
          id="global-search"
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-text-muted bg-surface border border-border rounded px-1.5 py-0.5">
          ⌘K
        </kbd>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-2">
        <button className="relative p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors" id="refresh-data">
          <RefreshCw className="w-4 h-4" />
        </button>
        <button className="relative p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors" id="notifications-btn">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-rose rounded-full" />
        </button>
        <button className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors" id="settings-btn">
          <Settings className="w-4 h-4" />
        </button>
        <div className="ml-2 pl-3 border-l border-border flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-xs font-bold text-white">
            PM
          </div>
        </div>
      </div>
    </header>
  );
}

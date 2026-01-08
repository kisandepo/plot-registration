
import React from 'react';
import { AppView } from '../types';

interface NavbarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems: { id: AppView; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'input', label: 'Add Record', icon: '📝' },
    { id: 'extract', label: 'Search & Extract', icon: '🔍' },
    { id: 'manage', label: 'All Records', icon: '📂' },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏗️</span>
            <span className="font-bold text-xl tracking-tight text-slate-800">PlotLedger AI</span>
          </div>
          <div className="hidden md:flex space-x-4">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
                  currentView === item.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
          <div className="md:hidden">
             {/* Mobile simple dropdown could go here, keeping simple for this build */}
             <select 
              className="bg-slate-100 border-none rounded-md p-2 text-sm"
              value={currentView}
              onChange={(e) => setView(e.target.value as AppView)}
             >
                {navItems.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
             </select>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

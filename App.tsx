
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PlotForm from './components/PlotForm';
import SearchSection from './components/SearchSection';
import StatsOverview from './components/StatsOverview';
import RecordList from './components/RecordList';
import { storageService } from './services/storageService';
import { PlotRecord, AppView } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('dashboard');
  const [records, setRecords] = useState<PlotRecord[]>([]);

  useEffect(() => {
    const loaded = storageService.getRecords();
    setRecords(loaded);
  }, []);

  const handleRecordsUpdate = (updated: PlotRecord[]) => {
    setRecords(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-700">
      <Navbar currentView={view} setView={setView} />
      
      <main className="pb-20">
        {view === 'dashboard' && (
          <div className="animate-in fade-in duration-500">
            <header className="max-w-7xl mx-auto px-4 pt-10">
               <h1 className="text-4xl font-black text-slate-800 tracking-tight">Executive Dashboard</h1>
               <p className="text-slate-500 mt-2 font-medium">Real-time overview of your plot allocations</p>
            </header>
            <StatsOverview records={records} />
          </div>
        )}

        {view === 'input' && (
          <div className="animate-in slide-in-from-bottom-4 fade-in duration-500 px-4">
            <header className="max-w-2xl mx-auto pt-10 text-center">
               <h1 className="text-3xl font-bold text-slate-800">Add Entry</h1>
               <p className="text-slate-500 mt-1">Capture new customer and plot details</p>
            </header>
            <PlotForm onSuccess={handleRecordsUpdate} />
          </div>
        )}

        {view === 'extract' && (
          <div className="animate-in zoom-in-95 fade-in duration-500">
            <SearchSection records={records} />
          </div>
        )}

        {view === 'manage' && (
          <div className="animate-in fade-in duration-500">
            <header className="max-w-7xl mx-auto px-4 pt-10">
               <h1 className="text-3xl font-bold text-slate-800">Plot Registry</h1>
               <p className="text-slate-500 mt-1">Manage all stored data and export records</p>
            </header>
            <RecordList records={records} onUpdate={handleRecordsUpdate} />
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 p-3 flex justify-center text-[10px] text-slate-400 font-medium uppercase tracking-widest z-40">
        &copy; {new Date().getFullYear()} Real Estate Ledger &bull; AI Powered Insights
      </footer>
    </div>
  );
};

export default App;

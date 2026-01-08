
import React, { useState, useEffect } from 'react';
import { PlotRecord } from '../types';
import { geminiService } from '../services/geminiService';

interface StatsOverviewProps {
  records: PlotRecord[];
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ records }) => {
  const [analysis, setAnalysis] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);

  const stats = {
    total: records.length,
    sold: records.filter(r => r.status === 'Sold').length,
    reserved: records.filter(r => r.status === 'Reserved').length,
    available: records.filter(r => r.status === 'Available').length,
  };

  const handleAIAnalyze = async () => {
    setAnalyzing(true);
    const result = await geminiService.analyzeLedger(records);
    setAnalysis(result);
    setAnalyzing(false);
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Records', value: stats.total, color: 'indigo', icon: '📄' },
          { label: 'Plots Sold', value: stats.sold, color: 'red', icon: '💰' },
          { label: 'Reserved', value: stats.reserved, color: 'amber', icon: '⏳' },
          { label: 'Available', value: stats.available, color: 'emerald', icon: '✅' },
        ].map(stat => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 text-sm font-medium">{stat.label}</span>
              <span className="text-xl">{stat.icon}</span>
            </div>
            <div className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
              <span className="p-2 bg-indigo-500/20 rounded-lg">✨</span>
              AI Business Intelligence
            </h2>
            <p className="text-indigo-200 max-w-lg">
              Unlock insights from your ledger using Gemini. Get automated summaries of sales trends and customer behavior.
            </p>
          </div>
          <button
            onClick={handleAIAnalyze}
            disabled={analyzing || records.length === 0}
            className="px-8 py-4 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl font-bold shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {analyzing ? 'Analyzing Data...' : 'Generate AI Summary'}
          </button>
        </div>

        {analysis && (
          <div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
             <div className="prose prose-invert prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-indigo-50 leading-relaxed font-light">
                  {analysis}
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsOverview;

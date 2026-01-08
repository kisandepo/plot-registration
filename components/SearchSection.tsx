
import React, { useState, useMemo } from 'react';
import { PlotRecord } from '../types';

interface SearchSectionProps {
  records: PlotRecord[];
}

const SearchSection: React.FC<SearchSectionProps> = ({ records }) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query) return [];
    const q = query.toLowerCase();
    return records.filter(r => 
      r.plotNumber.toLowerCase().includes(q) || 
      r.customerPhone.includes(q) || 
      r.customerName.toLowerCase().includes(q)
    );
  }, [query, records]);

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold mb-2 text-slate-800">Extract Data</h2>
        <p className="text-slate-500 mb-8 font-medium">Search by Plot Number, Customer Name, or Phone Number</p>
        
        <div className="relative group mb-10">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl grayscale group-focus-within:grayscale-0 transition-all">🔍</span>
          <input
            autoFocus
            type="text"
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none text-lg"
            placeholder="Type to search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {query && filtered.length > 0 ? (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Results ({filtered.length})</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {filtered.map(r => (
                <div key={r.id} className="p-6 rounded-xl border border-slate-100 bg-slate-50 hover:border-indigo-200 hover:bg-white transition-all shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full">{r.plotNumber}</span>
                    <span className={`text-xs px-2 py-1 rounded font-medium ${
                      r.status === 'Sold' ? 'bg-red-100 text-red-600' :
                      r.status === 'Reserved' ? 'bg-amber-100 text-amber-600' :
                      'bg-emerald-100 text-emerald-600'
                    }`}>
                      {r.status}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-800">{r.customerName}</h4>
                  <p className="text-slate-600 text-sm mt-1">📞 {r.customerPhone}</p>
                  <p className="text-slate-400 text-xs mt-4">Record Date: {new Date(r.timestamp).toLocaleString()}</p>
                  {r.notes && (
                    <div className="mt-4 pt-4 border-t border-slate-100 italic text-sm text-slate-500">
                      "{r.notes}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : query ? (
          <div className="text-center py-20 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <div className="text-4xl mb-4">🕵️‍♂️</div>
            <p className="text-slate-500">No records found matching "{query}"</p>
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-xl border border-dashed border-slate-200 opacity-60">
            <div className="text-4xl mb-4">📋</div>
            <p className="text-slate-500">Start typing to see matching records</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchSection;

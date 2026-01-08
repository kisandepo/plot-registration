
import React from 'react';
import { PlotRecord } from '../types';
import { storageService } from '../services/storageService';

interface RecordListProps {
  records: PlotRecord[];
  onUpdate: (records: PlotRecord[]) => void;
}

const RecordList: React.FC<RecordListProps> = ({ records, onUpdate }) => {
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this record?')) {
      const updated = storageService.deleteRecord(id);
      onUpdate(updated);
    }
  };

  const handleExport = () => {
    storageService.exportToCSV(records);
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Master Ledger</h2>
            <p className="text-sm text-slate-500">{records.length} records total</p>
          </div>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-all"
          >
            <span>📥</span> Export to Excel (CSV)
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4">Plot</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-slate-400 italic">No records yet.</td>
                </tr>
              ) : (
                records.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 font-bold text-slate-700">{r.plotNumber}</td>
                    <td className="px-6 py-4 text-slate-600">{r.customerName}</td>
                    <td className="px-6 py-4 font-mono text-sm text-slate-500">{r.customerPhone}</td>
                    <td className="px-6 py-4">
                       <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter ${
                        r.status === 'Sold' ? 'bg-red-100 text-red-600' :
                        r.status === 'Reserved' ? 'bg-amber-100 text-amber-600' :
                        'bg-emerald-100 text-emerald-600'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDelete(r.id)}
                        className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete record"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RecordList;

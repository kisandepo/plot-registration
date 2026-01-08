
import React, { useState } from 'react';
import { storageService } from '../services/storageService';
import { PlotRecord } from '../types';

interface PlotFormProps {
  onSuccess: (updated: PlotRecord[]) => void;
}

const PlotForm: React.FC<PlotFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    plotNumber: '',
    customerName: '',
    customerPhone: '',
    status: 'Reserved' as PlotRecord['status'],
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate brief delay for UX feel
    setTimeout(() => {
      const updated = storageService.addRecord(formData);
      onSuccess(updated);
      setFormData({ plotNumber: '', customerName: '', customerPhone: '', status: 'Reserved', notes: '' });
      setLoading(false);
      alert('Record added successfully!');
    }, 400);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-2xl mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
        <span>📝</span> New Plot Entry
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Plot Number</label>
            <input
              required
              type="text"
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
              placeholder="e.g. A-101"
              value={formData.plotNumber}
              onChange={e => setFormData({ ...formData, plotNumber: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              value={formData.status}
              onChange={e => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="Available">Available</option>
              <option value="Reserved">Reserved</option>
              <option value="Sold">Sold</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Customer Name</label>
          <input
            required
            type="text"
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            placeholder="Full Name"
            value={formData.customerName}
            onChange={e => setFormData({ ...formData, customerName: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
          <input
            required
            type="tel"
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            placeholder="+1 (555) 000-0000"
            value={formData.customerPhone}
            onChange={e => setFormData({ ...formData, customerPhone: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
          <textarea
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 transition-all outline-none h-24"
            placeholder="Any additional details..."
            value={formData.notes}
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
          />
        </div>

        <button
          disabled={loading}
          type="submit"
          className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition-all duration-200 disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Save Record'}
        </button>
      </form>
    </div>
  );
};

export default PlotForm;


import { PlotRecord } from '../types';

const STORAGE_KEY = 'plot_ledger_data';

export const storageService = {
  saveRecords: (records: PlotRecord[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  },

  getRecords: (): PlotRecord[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  addRecord: (record: Omit<PlotRecord, 'id' | 'timestamp'>) => {
    const records = storageService.getRecords();
    const newRecord: PlotRecord = {
      ...record,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    const updated = [...records, newRecord];
    storageService.saveRecords(updated);
    return updated;
  },

  deleteRecord: (id: string) => {
    const records = storageService.getRecords();
    const updated = records.filter(r => r.id !== id);
    storageService.saveRecords(updated);
    return updated;
  },

  exportToCSV: (records: PlotRecord[]) => {
    const headers = ['Plot Number', 'Customer Name', 'Customer Phone', 'Status', 'Date', 'Notes'];
    const rows = records.map(r => [
      r.plotNumber,
      r.customerName,
      r.customerPhone,
      r.status,
      new Date(r.timestamp).toLocaleDateString(),
      r.notes
    ]);

    const csvContent = [headers, ...rows]
      .map(e => e.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `plot_data_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

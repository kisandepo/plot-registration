
export interface PlotRecord {
  id: string;
  plotNumber: string;
  customerName: string;
  customerPhone: string;
  timestamp: string;
  status: 'Reserved' | 'Sold' | 'Available';
  notes: string;
}

export type AppView = 'dashboard' | 'input' | 'extract' | 'manage';

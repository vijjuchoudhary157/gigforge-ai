import React from 'react';
import { useData } from '../context/DataContext';
import { FileText, ExternalLink, Download } from 'lucide-react';

export default function Contracts() {
  const { user } = useData();

  const contracts = [
    {
      id: 'ctr_1',
      title: 'LLM Fine-tuning Service',
      freelancer: 'Sarah Jenkins',
      amount: '$14,500',
      status: 'Active',
      endDate: 'Oct 24, 2026'
    },
    {
      id: 'ctr_2',
      title: 'React Dashboard UI',
      freelancer: 'Marcus Ray',
      amount: '$4,200',
      status: 'Completed',
      endDate: 'Sep 12, 2026'
    }
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Contracts</h1>
        <p className="text-secondary">Manage active agreements and view historical contracts.</p>
      </div>

      <div className="glass-card overflow-hidden mt-4">
        <table className="w-full text-sm text-left">
          <thead className="bg-surface/50 border-b border-border/50 text-secondary">
            <tr>
              <th className="px-6 py-4 font-medium">Contract Title</th>
              <th className="px-6 py-4 font-medium">Freelancer</th>
              <th className="px-6 py-4 font-medium">Amount</th>
              <th className="px-6 py-4 font-medium">End Date</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {contracts.map(contract => (
              <tr key={contract.id} className="hover:bg-surface/30 transition-colors group">
                <td className="px-6 py-4 font-medium text-primary flex items-center gap-2">
                  <FileText size={16} className="text-secondary" />
                  {contract.title}
                </td>
                <td className="px-6 py-4">{contract.freelancer}</td>
                <td className="px-6 py-4 font-mono">{contract.amount}</td>
                <td className="px-6 py-4 text-secondary">{contract.endDate}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${
                    contract.status === 'Active' ? 'bg-success/10 text-success border border-success/20' : 'bg-surface border border-border text-secondary'
                  }`}>
                    {contract.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-secondary hover:text-primary"><Download size={16} /></button>
                    <button className="text-secondary hover:text-primary"><ExternalLink size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

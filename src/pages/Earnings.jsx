import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Wallet, ArrowDownLeft, ArrowUpRight, Clock, CheckCircle2 } from 'lucide-react';

export default function Earnings() {
  const { user } = useData();
  const [withdrawState, setWithdrawState] = useState('idle'); // idle | processing | success

  const handleWithdraw = () => {
    if (withdrawState !== 'idle') return;
    setWithdrawState('processing');
    setTimeout(() => {
      setWithdrawState('success');
      setTimeout(() => setWithdrawState('idle'), 3000);
    }, 1000);
  };

  const transactions = [
    { id: 1, type: 'credit', amount: '$2,400.00', desc: 'Milestone 2 - RAG Pipeline', date: 'Oct 12, 2026', status: 'Cleared' },
    { id: 2, type: 'debit', amount: '-$1,000.00', desc: 'Withdrawal to Bank ****4592', date: 'Oct 10, 2026', status: 'Processed' },
    { id: 3, type: 'credit', amount: '$850.00', desc: 'Hourly - Frontend fixes', date: 'Oct 05, 2026', status: 'Cleared' }
  ];

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Earnings & Wallet</h1>
          <p className="text-secondary">Manage your funds and transaction history.</p>
        </div>
      </div>

      <div className="glass-panel p-8 flex flex-col md:flex-row gap-8 items-center justify-between border-accent/20">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
            <Wallet size={32} />
          </div>
          <div>
            <div className="text-sm font-medium text-secondary mb-1">Available to Withdraw</div>
            <div className="text-4xl font-bold text-primary">${user.balance.toLocaleString()}</div>
          </div>
        </div>
        <button 
          onClick={handleWithdraw}
          disabled={withdrawState !== 'idle'}
          className={`w-full md:w-auto font-medium px-8 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${
            withdrawState === 'success' ? 'bg-success/10 text-success border border-success/20 cursor-default' :
            withdrawState === 'processing' ? 'bg-primary/50 text-background cursor-wait' :
            'bg-primary text-background hover:bg-white'
          }`}
        >
          {withdrawState === 'success' && <CheckCircle2 size={18} />}
          {withdrawState === 'success' ? 'Funds Withdrawn' : 
           withdrawState === 'processing' ? 'Processing...' : 
           'Withdraw Funds'}
        </button>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
        <div className="glass-card overflow-hidden">
          <div className="divide-y divide-border/50">
            {transactions.map(tx => (
              <div key={tx.id} className="flex items-center justify-between p-4 hover:bg-surface/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.type === 'credit' ? 'bg-success/10 text-success' : 'bg-surface text-secondary border border-border'
                  }`}>
                    {tx.type === 'credit' ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                  </div>
                  <div>
                    <div className="font-medium text-primary">{tx.desc}</div>
                    <div className="text-xs text-secondary flex items-center gap-1">
                      <Clock size={12} /> {tx.date} • {tx.status}
                    </div>
                  </div>
                </div>
                <div className={`font-mono font-medium ${tx.type === 'credit' ? 'text-success' : 'text-primary'}`}>
                  {tx.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

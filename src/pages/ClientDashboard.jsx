import React from 'react';
import { useData } from '../context/DataContext';
import { Sparkles, Users, TrendingUp, MoreHorizontal, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sparkline = ({ color }) => (
  <svg viewBox="0 0 100 30" className="absolute bottom-0 left-0 w-full h-1/2 opacity-20 pointer-events-none" preserveAspectRatio="none">
    <path d="M0,30 L0,15 C10,12 20,25 30,18 C40,11 50,22 60,10 C70,-2 80,15 90,8 L100,5 L100,30 Z" fill={`url(#gradient-${color})`} />
    <path d="M0,15 C10,12 20,25 30,18 C40,11 50,22 60,10 C70,-2 80,15 90,8 L100,5" fill="none" stroke={`var(--color-${color})`} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    <defs>
      <linearGradient id={`gradient-${color}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor={`var(--color-${color})`} stopOpacity="1" />
        <stop offset="100%" stopColor={`var(--color-${color})`} stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

export default function ClientDashboard() {
  const { user, jobs } = useData();

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Overview</h1>
          <p className="text-secondary text-sm">Here's what's happening with your workspace today.</p>
        </div>
        <Link 
          to="/post-job"
          className="bg-primary text-background font-medium px-4 py-2 rounded-lg hover:bg-white transition-colors flex items-center gap-2 text-sm shadow-sm"
        >
          <Sparkles size={14} />
          New Gig
        </Link>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4 relative z-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">Active Spend (30d)</span>
            <div className="flex items-center gap-1 text-[10px] font-bold text-success bg-success/10 border border-success/20 px-1.5 py-0.5 rounded">
              <TrendingUp size={10} /> +14.2%
            </div>
          </div>
          <div className="text-3xl font-bold text-primary relative z-10">${user.balance.toLocaleString()}</div>
          <Sparkline color="accent" />
        </div>
        
        <div className="glass-card p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4 relative z-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">Active Jobs</span>
            <div className="flex items-center gap-1 text-[10px] font-bold text-success bg-success/10 border border-success/20 px-1.5 py-0.5 rounded">
              <TrendingUp size={10} /> +2
            </div>
          </div>
          <div className="text-3xl font-bold text-primary relative z-10">{jobs.length}</div>
          <Sparkline color="success" />
        </div>
        
        <div className="glass-card p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4 relative z-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">Candidates</span>
            <div className="flex items-center gap-1 text-[10px] font-bold text-warning bg-warning/10 border border-warning/20 px-1.5 py-0.5 rounded">
              <Activity size={10} /> +45%
            </div>
          </div>
          <div className="text-3xl font-bold text-primary relative z-10">
            {jobs.reduce((acc, curr) => acc + curr.applicants, 0)}
          </div>
          <Sparkline color="warning" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Active Jobs Table */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-sm font-semibold tracking-wide">Active Postings</h2>
              <Link to="/post-job" className="text-xs font-medium text-secondary hover:text-primary transition-colors">View all</Link>
            </div>
            
            <div className="glass-card overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface border-b border-border text-secondary text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4 font-medium">Role / Title</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Candidates</th>
                    <th className="px-6 py-4 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {jobs.map(job => (
                    <tr key={job.id} className="hover:bg-surface/50 transition-colors group cursor-pointer">
                      <td className="px-6 py-4 font-medium text-primary">{job.title}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-bold ${
                          job.status === 'active' ? 'bg-success/10 text-success border border-success/20' : 'bg-surface border border-border text-secondary'
                        }`}>
                          {job.status === 'active' ? 'Active' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-secondary">{job.applicants} applicants</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-secondary hover:text-primary transition-colors p-1 rounded hover:bg-surface border border-transparent hover:border-border">
                          <MoreHorizontal size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {jobs.length === 0 && (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-secondary">No active postings found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Revenue Trend Placeholder */}
          <div>
            <h2 className="text-sm font-semibold tracking-wide mb-4">Spend Velocity</h2>
            <div className="glass-card p-6 h-64 flex flex-col relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-5">
                 <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="none">
                    <path d="M0,50 L0,40 C20,30 30,45 50,20 C70,-5 80,30 100,10 L100,50 Z" fill="currentColor"/>
                 </svg>
              </div>
              <div className="relative z-10 flex flex-col h-full justify-between">
                 <div className="text-xs font-semibold text-secondary uppercase tracking-wider">Est. Monthly Spend</div>
                 <div className="flex items-end justify-between border-b border-border border-dashed pb-2">
                   <div className="text-4xl font-bold text-primary">$42,500</div>
                   <div className="text-sm text-secondary">Projected</div>
                 </div>
                 <div className="flex justify-between items-end h-24 pt-4">
                    {[40, 60, 45, 80, 55, 90, 75].map((h, i) => (
                      <div key={i} className="w-8 bg-accent/20 border border-accent/30 rounded-t-sm hover:bg-accent/40 transition-colors cursor-pointer" style={{ height: `${h}%` }}></div>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div>
          <h2 className="text-sm font-semibold tracking-wide mb-4">Recent Activity</h2>
          <div className="glass-card p-4">
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              {[
                { time: '2h ago', text: 'Marcus Ray accepted offer for Senior LLM Engineer.', type: 'success' },
                { time: '5h ago', text: 'Milestone 2 payment of $2,400 cleared.', type: 'accent' },
                { time: '1d ago', text: 'Drafted new project: Fine-tune LLaMA 3.', type: 'secondary' }
              ].map((act, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className={`flex items-center justify-center w-3 h-3 rounded-full border-2 border-background bg-${act.type} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10`}></div>
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-lg border border-border bg-surface/50 shadow-sm text-xs">
                    <div className="text-secondary mb-1">{act.time}</div>
                    <div className="text-primary">{act.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

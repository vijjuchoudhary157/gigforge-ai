import React from 'react';
import { useData } from '../context/DataContext';
import { Target, Clock, Trophy, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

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

export default function FreelancerDashboard() {
  const { user } = useData();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight mb-1">Welcome back, {user.name.split(' ')[0]}</h1>
        <p className="text-secondary text-sm">Your AI engineering workstation.</p>
      </header>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div variants={item} className="glass-card p-6 border-accent/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Trophy size={64} />
          </div>
          <div className="flex flex-col h-full relative z-10">
            <span className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">Available Balance</span>
            <div className="text-4xl font-bold text-primary mb-4">${user.balance.toLocaleString()}</div>
            <Link to="/earnings" className="text-sm text-accent hover:text-white transition-colors flex items-center gap-1 mt-auto">
              Withdraw Funds <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>

        <motion.div variants={item} className="glass-card p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4 relative z-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">Active Milestones</span>
            <Target size={14} className="text-secondary" />
          </div>
          <div className="text-3xl font-bold text-primary relative z-10">3</div>
          <Sparkline color="success" />
        </motion.div>

        <motion.div variants={item} className="glass-card p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4 relative z-10">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">Hours Tracked (Week)</span>
            <Clock size={14} className="text-secondary" />
          </div>
          <div className="text-3xl font-bold text-primary relative z-10">28.5 <span className="text-lg text-secondary font-normal">hrs</span></div>
          <Sparkline color="warning" />
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-sm font-semibold tracking-wide mb-4">Upcoming Deadlines</h2>
          <div className="glass-card overflow-hidden">
            {[
              { task: 'Deploy RAG Pipeline to Staging', project: 'Nexus Core', due: 'Tomorrow, 5:00 PM' },
              { task: 'Optimize Vector DB Queries', project: 'Nexus Core', due: 'Oct 24, 2026' }
            ].map((d, i) => (
              <div key={i} className="p-4 border-b border-border/50 last:border-0 hover:bg-surface/50 transition-colors group cursor-pointer">
                <div className="font-medium text-primary mb-1 group-hover:text-accent transition-colors">{d.task}</div>
                <div className="flex items-center justify-between text-xs text-secondary">
                  <span>{d.project}</span>
                  <span className={i === 0 ? 'text-warning font-medium bg-warning/10 px-2 py-0.5 rounded border border-warning/20' : ''}>{d.due}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold tracking-wide flex items-center gap-2">
               AI Job Matches
               <Sparkles size={14} className="text-accent" />
            </h2>
            <Link to="/feed" className="text-xs font-medium text-secondary hover:text-primary transition-colors">View all</Link>
          </div>
          <div className="glass-card overflow-hidden">
            {[
              { title: 'Computer Vision Engineer for Autonomous Drones', match: 98, budget: '$110/hr' },
              { title: 'MLOps Specialist for High-Frequency Trading', match: 92, budget: '$150/hr' }
            ].map((job, i) => (
              <div key={i} className="p-4 border-b border-border/50 last:border-0 hover:bg-surface/50 transition-colors group cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-medium text-primary leading-tight group-hover:text-accent transition-colors">{job.title}</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider bg-success/10 text-success border border-success/20 px-2 py-0.5 rounded whitespace-nowrap ml-2">
                    {job.match}% Match
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-secondary font-mono">{job.budget}</span>
                  <span className="text-secondary group-hover:text-primary transition-colors">Apply &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

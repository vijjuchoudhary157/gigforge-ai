import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Hexagon, ArrowRight, Code, Zap, Shield, Sparkles } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/30 flex flex-col relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-accent/20 rounded-full blur-[150px] pointer-events-none opacity-50" />
      <div className="absolute top-[20%] right-0 w-[500px] h-[500px] bg-success/10 rounded-full blur-[150px] pointer-events-none opacity-30" />

      <header className="h-20 border-b border-border/50 bg-background/50 backdrop-blur-md flex items-center justify-between px-8 max-w-7xl mx-auto w-full relative z-20">
        <div className="flex items-center gap-2">
          <Hexagon className="text-primary" size={24} />
          <span className="font-bold text-lg tracking-tight">GigForge</span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/auth')}
            className="text-sm font-medium text-secondary hover:text-primary transition-colors"
          >
            Log in
          </button>
          <button 
            onClick={() => navigate('/auth')}
            className="text-sm font-medium bg-primary text-background px-5 py-2 rounded-lg hover:bg-white transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
          >
            Start Hiring
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center pt-32 text-center px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface/50 mb-8 text-xs font-semibold text-secondary shadow-sm backdrop-blur-md cursor-pointer hover:bg-surface transition-colors">
            <Sparkles size={14} className="text-accent" />
            <span className="text-primary">GigForge Enterprise 2.0</span> is now available
            <ArrowRight size={14} className="ml-1" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
            The intelligent network for <br/> elite AI engineering.
          </h1>
          
          <p className="text-lg md:text-xl text-secondary mb-12 max-w-2xl mx-auto leading-relaxed">
            Connect with verified AI engineers, manage complex machine learning projects, and scale your intelligent infrastructure with enterprise-grade tools.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => navigate('/auth')}
              className="w-full sm:w-auto bg-primary text-background px-8 py-3.5 rounded-lg font-medium hover:bg-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2 group"
            >
              Start Building
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => alert('Documentation is coming soon!')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg font-medium text-primary bg-surface/50 border border-border hover:bg-surface hover:border-border/80 transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <Code size={18} className="text-secondary" />
              Read Docs
            </button>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full mt-32 relative z-10 pb-32">
          {[
            { icon: Zap, title: 'AI Matchmaking', desc: 'Our proprietary models match you with engineers based on exact technical requirements and historical success rates.' },
            { icon: Shield, title: 'Verified Talent', desc: 'Every developer passes rigorous technical assessments and background checks before joining the network.' },
            { icon: Code, title: 'Unified Workspaces', desc: 'Manage code reviews, milestones, contracts, and payments from a single, beautifully designed dashboard.' },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
              className="glass-panel p-8 text-left group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center mb-6 group-hover:border-accent/50 transition-colors shadow-inner">
                <feature.icon className="text-primary group-hover:text-accent transition-colors" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-sm text-secondary leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="border-t border-border/50 py-8 text-center text-sm text-secondary bg-background/50 backdrop-blur-md relative z-20">
        &copy; 2026 GigForge AI Inc. All rights reserved.
      </footer>
    </div>
  );
}

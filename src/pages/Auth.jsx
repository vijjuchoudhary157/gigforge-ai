import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Hexagon, ArrowRight, Code } from 'lucide-react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Vercel-style subtle background gradient/glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/20 rounded-full blur-[120px] pointer-events-none opacity-50" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-[400px] glass-panel p-8 relative z-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border-border/80"
      >
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-surface/50 border border-border flex items-center justify-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] text-primary">
            <Hexagon size={24} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center mb-2 tracking-tight text-primary">
          {isLogin ? 'Welcome back' : 'Create an account'}
        </h2>
        <p className="text-secondary text-sm text-center mb-8">
          {isLogin ? 'Enter your details to access your workspace' : 'Join the elite network of AI professionals'}
        </p>

        <button type="button" onClick={handleSubmit} className="w-full bg-surface border border-border text-primary font-medium rounded-lg px-4 py-2.5 text-sm hover:bg-surface-hover hover:border-border/80 transition-all flex items-center justify-center gap-2 mb-6 shadow-sm">
          <Code size={16} />
          Continue with GitHub
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="h-px bg-border flex-1"></div>
          <span className="text-xs text-secondary font-medium uppercase tracking-wider">or</span>
          <div className="h-px bg-border flex-1"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-secondary uppercase tracking-wider">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full bg-surface/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner"
              />
            </div>
          )}
          
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-secondary uppercase tracking-wider">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full bg-surface/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-secondary uppercase tracking-wider flex justify-between">
              Password
              {isLogin && <button type="button" className="text-accent hover:text-accent-hover capitalize font-medium tracking-normal">Forgot?</button>}
            </label>
            <input 
              required
              type="password" 
              className="w-full bg-surface/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-primary text-background font-medium rounded-lg px-4 py-2.5 text-sm hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all flex items-center justify-center gap-2 mt-6 group"
          >
            {isLogin ? 'Sign In' : 'Sign Up'}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-secondary">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary hover:underline font-medium"
          >
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

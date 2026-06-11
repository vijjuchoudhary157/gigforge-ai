import React, { useState } from 'react';
import { Bell, Search, Hexagon, Command } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useNavigate, Link } from 'react-router-dom';

export default function TopNav() {
  const { user, toggleRole } = useData();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 border-b border-border bg-background/80 backdrop-blur-2xl z-50 flex items-center justify-between px-6 shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.02)]">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
          <Hexagon size={18} />
        </div>
        <Link to="/" className="font-bold text-lg tracking-tight text-primary">
          GigForge
        </Link>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        {/* Command Palette Placeholder */}
        <div className="hidden md:flex items-center relative group cursor-text">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary group-hover:text-primary transition-colors">
            <Search size={14} />
          </div>
          <div className="w-72 bg-surface/50 border border-border rounded-lg pl-9 pr-3 py-1.5 flex items-center justify-between group-hover:border-border/80 transition-all shadow-inner">
            <span className="text-sm text-secondary">Search...</span>
            <div className="flex items-center gap-1 text-[10px] font-medium text-secondary bg-background border border-border px-1.5 py-0.5 rounded shadow-sm">
              <Command size={10} />
              <span>K</span>
            </div>
          </div>
        </div>

        <button 
          onClick={toggleRole}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-border hover:bg-surface-hover hover:border-secondary transition-all shadow-sm"
        >
          View as {user.role === 'client' ? 'Freelancer' : 'Client'}
        </button>

        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-secondary hover:text-primary hover:bg-surface transition-all relative"
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border border-background"></span>
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 glass-panel p-4 z-50 origin-top-right animate-in fade-in zoom-in-95 duration-200">
              <h3 className="text-sm font-semibold mb-3">Notifications</h3>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-accent flex-shrink-0" />
                  <div>
                    <div className="text-sm text-primary">New candidate applied</div>
                    <div className="text-xs text-secondary mt-0.5">Marcus Ray applied for Senior LLM Engineer.</div>
                    <div className="text-[10px] text-secondary mt-1">2m ago</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 pl-4 md:pl-6 border-l border-border/50">
          <button 
            onClick={() => navigate('/settings')}
            className="w-8 h-8 rounded-full overflow-hidden border border-border hover:border-accent transition-colors"
          >
            <img src={user.avatar} alt="Profile" className="w-full h-full object-cover bg-surface" />
          </button>
        </div>
      </div>
    </header>
  );
}

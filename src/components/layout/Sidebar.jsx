import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { 
  LayoutDashboard, Briefcase, Users, FileText, Settings, MessageSquare,
  Search, Wallet, User, Sparkles, Building, ChevronLeft, ChevronRight,
  ChevronsUpDown, Hexagon
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function Sidebar({ isCollapsed, setIsCollapsed }) {
  const { user } = useData();
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = useState(false);

  const clientLinks = [
    { name: 'Overview', to: '/dashboard', icon: LayoutDashboard },
    { name: 'Post Job', to: '/post-job', icon: Sparkles },
    { name: 'Candidates', to: '/candidates', icon: Users },
    { name: 'Contracts', to: '/contracts', icon: FileText },
    { name: 'Messages', to: '/messages', icon: MessageSquare },
    { name: 'Settings', to: '/settings', icon: Building },
  ];

  const freelancerLinks = [
    { name: 'Overview', to: '/dashboard', icon: LayoutDashboard },
    { name: 'Job Feed', to: '/feed', icon: Search },
    { name: 'Active Work', to: '/workspace', icon: Briefcase },
    { name: 'Messages', to: '/messages', icon: MessageSquare },
    { name: 'Earnings', to: '/earnings', icon: Wallet },
    { name: 'Profile', to: '/profile', icon: User },
  ];

  const links = user.role === 'client' ? clientLinks : freelancerLinks;

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isCollapsed ? 64 : 256 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen border-r border-border bg-surface/30 backdrop-blur-2xl z-40 flex flex-col pt-16 group"
    >
      {/* Collapse Toggle */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-surface border border-border flex items-center justify-center text-secondary hover:text-primary hover:border-secondary transition-all opacity-0 group-hover:opacity-100 z-50 shadow-md"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div className="p-3 flex-1 flex flex-col gap-6">
        {/* Workspace Switcher */}
        <div className="relative">
          <button 
            onClick={() => setShowWorkspaceDropdown(!showWorkspaceDropdown)}
            className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-surface-hover transition-colors text-left"
          >
            <div className="w-8 h-8 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 text-accent">
              <Hexagon size={16} />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate text-primary">{user.company || 'Personal Workspace'}</div>
                <div className="text-xs text-secondary truncate capitalize">{user.role} Plan</div>
              </div>
            )}
            {!isCollapsed && <ChevronsUpDown size={14} className="text-secondary flex-shrink-0" />}
          </button>
        </div>

        <nav className="space-y-1 flex-1">
          {!isCollapsed && (
            <div className="text-xs font-semibold text-secondary uppercase tracking-wider mb-3 px-3">
              Menu
            </div>
          )}
          
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              title={isCollapsed ? link.name : undefined}
              className={({ isActive }) => 
                cn(
                  'flex items-center gap-3 rounded-lg text-secondary hover:text-primary transition-all font-medium text-sm group/nav relative overflow-hidden',
                  isCollapsed ? 'justify-center p-3' : 'px-3 py-2',
                  isActive ? 'bg-surface-hover text-primary shadow-[inset_0_1px_0_0_rgba(255,255,255,0.02)] border border-border/50' : 'hover:bg-surface/50 border border-transparent'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <link.icon size={18} className={cn("flex-shrink-0 relative z-10 transition-transform duration-300", isActive && "text-accent scale-110", !isCollapsed && "group-hover/nav:scale-110")} />
                  
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="truncate relative z-10"
                      >
                        {link.name}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Active Indicator Glow */}
                  {isActive && (
                    <motion.div 
                      layoutId="sidebar-active"
                      className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent opacity-50 z-0"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </motion.aside>
  );
}

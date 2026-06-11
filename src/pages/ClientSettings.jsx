import React from 'react';
import { useData } from '../context/DataContext';

export default function ClientSettings() {
  const { user, setUser } = useData();

  const handleSave = (e) => {
    e.preventDefault();
    // Simulate save
    alert('Settings saved successfully');
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-secondary">Manage your workspace preferences and company profile.</p>
      </div>

      <div className="glass-panel p-8">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="flex items-center gap-6 pb-6 border-b border-border">
            <div className="w-20 h-20 rounded-full bg-surface border border-border overflow-hidden">
              <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div>
              <button type="button" className="bg-surface text-primary px-4 py-2 border border-border rounded-lg text-sm hover:bg-surface-hover transition-colors mb-2">
                Change Avatar
              </button>
              <p className="text-xs text-secondary">JPG, GIF or PNG. 1MB max.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary">Full Name</label>
              <input 
                value={user.name}
                onChange={(e) => setUser({...user, name: e.target.value})}
                className="w-full bg-surface border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary">Company Name</label>
              <input 
                value={user.company}
                onChange={(e) => setUser({...user, company: e.target.value})}
                className="w-full bg-surface border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary">Email Address</label>
            <input 
              value="alex@nexus.ai"
              readOnly
              className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-secondary cursor-not-allowed"
            />
          </div>

          <div className="pt-6 border-t border-border flex justify-end gap-4">
            <button type="button" className="text-secondary hover:text-primary px-4 py-2 text-sm">Cancel</button>
            <button type="submit" className="bg-primary text-background font-medium px-6 py-2 rounded-lg text-sm hover:bg-white transition-colors">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

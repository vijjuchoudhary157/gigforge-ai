import React from 'react';
import { useData } from '../context/DataContext';
import { CheckSquare, Upload, GitBranch, MessageSquare } from 'lucide-react';

export default function Workspace() {
  const tasks = [
    { id: 1, title: 'Set up development environment', status: 'done' },
    { id: 2, title: 'Train initial RAG retriever', status: 'in-progress' },
    { id: 3, title: 'Evaluate with test dataset', status: 'todo' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Project Workspace</h1>
        <p className="text-secondary">Nexus Core • RAG Pipeline Optimization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4">Milestone Tasks</h2>
            <div className="space-y-3">
              {tasks.map(task => (
                <div key={task.id} className="flex items-center gap-3 p-3 bg-surface/50 border border-border/50 rounded-lg">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                    task.status === 'done' ? 'bg-accent border-accent text-white' : 'border-secondary'
                  }`}>
                    {task.status === 'done' && <CheckSquare size={14} />}
                  </div>
                  <span className={`flex-1 ${task.status === 'done' ? 'line-through text-secondary' : 'text-primary'}`}>
                    {task.title}
                  </span>
                  {task.status === 'in-progress' && (
                    <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full font-medium">In Progress</span>
                  )}
                </div>
              ))}
            </div>
            <button onClick={() => alert('Task creation is locked in demo mode.')} className="mt-4 text-sm text-accent hover:underline">+ Add Task</button>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4">File Deliverables</h2>
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-secondary transition-colors cursor-pointer bg-surface/30">
              <Upload className="mx-auto text-secondary mb-3" size={24} />
              <p className="text-sm text-primary font-medium mb-1">Click to upload or drag and drop</p>
              <p className="text-xs text-secondary">SVG, PNG, JPG or ZIP (max. 100MB)</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-card p-6">
            <h2 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4">Integrations</h2>
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-3 bg-surface border border-border rounded-lg hover:border-secondary transition-colors">
                <div className="flex items-center gap-3 text-sm font-medium">
                  <GitBranch size={16} /> GitHub Repo
                </div>
                <span className="text-xs text-success">Connected</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-surface border border-border rounded-lg hover:border-secondary transition-colors">
                <div className="flex items-center gap-3 text-sm font-medium">
                  <MessageSquare size={16} /> Slack Channel
                </div>
                <span className="text-xs text-secondary">Connect</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

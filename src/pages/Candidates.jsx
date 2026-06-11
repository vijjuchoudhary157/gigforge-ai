import React from 'react';
import { useData } from '../context/DataContext';
import { MoreHorizontal, MessageSquare, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Candidates() {
  const { candidates, setCandidates } = useData();
  const navigate = useNavigate();

  const handleStatusChange = (id, newStatus) => {
    setCandidates(candidates.map(c => c.id === id ? { ...c, status: newStatus } : c));
  };

  const columns = ['review', 'interviewing', 'offered', 'rejected'];

  return (
    <div className="flex flex-col gap-6 h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Candidate Pipeline</h1>
        <p className="text-secondary">Manage and review applicants across your active projects.</p>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
        {columns.map(col => (
          <div key={col} className="w-80 flex-shrink-0 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold capitalize text-secondary">{col}</h3>
              <span className="text-xs bg-surface border border-border px-2 py-0.5 rounded-full text-secondary">
                {candidates.filter(c => c.status === col).length}
              </span>
            </div>
            
            <div className="flex-1 bg-surface/30 rounded-xl border border-border/50 p-2 flex flex-col gap-3 min-h-[500px]">
              {candidates.filter(c => c.status === col).map(candidate => (
                <div key={candidate.id} className="bg-background border border-border rounded-lg p-4 cursor-pointer hover:border-secondary transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <img src={candidate.avatar} alt="" className="w-8 h-8 rounded-full border border-border" />
                      <div>
                        <div className="text-sm font-semibold">{candidate.name}</div>
                        <div className="text-xs text-secondary flex items-center gap-1">
                          <span className="text-accent font-medium">{candidate.matchScore}% Match</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-secondary hover:text-primary"><MoreHorizontal size={16}/></button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50">
                    <button 
                      onClick={() => navigate('/messages')}
                      className="text-xs text-secondary hover:text-primary flex items-center gap-1"
                    >
                      <MessageSquare size={14} /> Message
                    </button>
                    <div className="flex gap-1">
                      {col !== 'rejected' && (
                        <button 
                          onClick={() => handleStatusChange(candidate.id, 'rejected')}
                          className="w-6 h-6 rounded bg-surface hover:bg-danger/10 hover:text-danger flex items-center justify-center transition-colors text-secondary"
                        >
                          <X size={14} />
                        </button>
                      )}
                      {col === 'review' && (
                        <button 
                          onClick={() => handleStatusChange(candidate.id, 'interviewing')}
                          className="w-6 h-6 rounded bg-surface hover:bg-success/10 hover:text-success flex items-center justify-center transition-colors text-secondary"
                        >
                          <Check size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function PostJobWorkflow() {
  const { addJob } = useData();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: ''
  });

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      addJob({
        title: formData.title || 'Untitled AI Project',
        status: 'active',
        budget: formData.budget || 'Negotiable',
        applicants: 0,
        posted: 'Just now'
      });
      navigate('/dashboard');
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Create New Gig</h1>
        <p className="text-secondary">Let AI help you specify the exact requirements for your project.</p>
      </div>

      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${step >= i ? 'bg-accent' : 'bg-surface'}`} />
        ))}
      </div>

      <div className="glass-panel p-8">
        <form onSubmit={handleNext}>
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex items-center gap-2 text-accent mb-6">
                <Sparkles size={20} />
                <h2 className="text-lg font-semibold text-primary">Describe Your Goal</h2>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-secondary">Project Title</label>
                <input 
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                  placeholder="e.g. Fine-tune Llama 3 for Medical QA"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-secondary">Plain English Goal</label>
                <textarea 
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={4}
                  className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="I need a machine learning pipeline that can take our clinical notes and..."
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-lg font-semibold text-primary mb-6">Budget & Timeline</h2>
              <div className="space-y-2">
                <label className="text-sm font-medium text-secondary">Estimated Hourly Rate / Fixed Budget</label>
                <input 
                  required
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                  placeholder="e.g. $80/hr or $5,000 fixed"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex flex-col items-center justify-center text-center py-8">
                <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h2 className="text-2xl font-semibold mb-2">Ready to Post</h2>
                <p className="text-secondary max-w-sm">
                  Your project specification has been optimized. We will immediately notify 142 matched engineers.
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-border flex justify-between items-center">
            {step > 1 ? (
              <button 
                type="button"
                onClick={() => setStep(step - 1)}
                className="text-secondary hover:text-primary px-4 py-2"
              >
                Back
              </button>
            ) : <div />}
            
            <button 
              type="submit"
              className="bg-primary text-background font-medium px-6 py-2.5 rounded-lg hover:bg-white transition-colors flex items-center gap-2"
            >
              {step === 3 ? 'Publish Gig' : 'Continue'}
              {step !== 3 && <ArrowRight size={16} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

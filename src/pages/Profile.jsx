import React from 'react';
import { useData } from '../context/DataContext';
import { MapPin, Link as LinkIcon, Star, Code } from 'lucide-react';

export default function Profile() {
  const { user } = useData();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="glass-panel overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-accent/20 to-accent/5 border-b border-border relative">
          <div className="absolute -bottom-16 left-8">
            <div className="w-32 h-32 rounded-2xl bg-surface border-4 border-background overflow-hidden">
              <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        
        <div className="pt-20 px-8 pb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-1">{user.name}</h1>
              <p className="text-secondary text-lg">Senior Machine Learning Engineer</p>
              <div className="flex items-center gap-4 mt-3 text-sm text-secondary">
                <span className="flex items-center gap-1"><MapPin size={14}/> San Francisco, CA</span>
                <span className="flex items-center gap-1"><LinkIcon size={14}/> github.com/alexv</span>
                <span className="flex items-center gap-1 text-accent"><Star size={14}/> Top Rated (5.0)</span>
              </div>
            </div>
            <button onClick={() => alert('Profile editing is locked in demo mode.')} className="bg-surface border border-border text-primary px-4 py-2 rounded-lg text-sm hover:bg-surface-hover transition-colors">
              Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 border-t border-border/50 pt-8">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="text-lg font-semibold mb-3">About</h2>
                <p className="text-secondary leading-relaxed text-sm">
                  I specialize in building and scaling machine learning infrastructure. With over 8 years of experience, 
                  I've led teams in developing RAG pipelines, fine-tuning large language models, and deploying robust MLOps systems. 
                  Passionate about creating efficient, production-ready AI solutions that drive real business value.
                </p>
              </section>
              
              <section>
                <h2 className="text-lg font-semibold mb-3">Recent Work</h2>
                <div className="space-y-4">
                  {[1, 2].map(i => (
                    <div key={i} className="bg-surface/30 border border-border/50 rounded-lg p-4">
                      <h3 className="font-medium mb-1">Enterprise RAG Knowledge Base</h3>
                      <div className="text-xs text-secondary mb-3">Nexus AI • Completed Sep 2026</div>
                      <p className="text-sm text-secondary">
                        Architected and deployed a highly scalable Retrieval-Augmented Generation pipeline handling millions of documents.
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <section>
                <h2 className="text-lg font-semibold mb-3">Top Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {['PyTorch', 'TensorFlow', 'LLM Fine-tuning', 'MLOps', 'Kubernetes', 'Python', 'C++'].map(skill => (
                    <span key={skill} className="bg-surface border border-border text-primary text-xs px-2.5 py-1 rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
              
              <section>
                <h2 className="text-lg font-semibold mb-3">Metrics</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-secondary">Job Success</span>
                    <span className="font-medium text-success">100%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Total Earned</span>
                    <span className="font-medium text-primary">$124k+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Jobs Completed</span>
                    <span className="font-medium text-primary">14</span>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

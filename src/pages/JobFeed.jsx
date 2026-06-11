import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Search, Filter, Sparkles, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function JobFeed() {
  const { jobs } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [appliedJobs, setAppliedJobs] = useState(new Set());

  const handleApply = (id) => {
    setAppliedJobs(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  // Dummy feed data since jobs context only has client's own jobs
  const feedJobs = [
    {
      id: 'f_1',
      title: 'Computer Vision Engineer for Autonomous Drones',
      company: 'AeroTech AI',
      match: 98,
      budget: '$110/hr',
      type: 'Hourly',
      duration: '3-6 months',
      posted: '2 hours ago',
      tags: ['PyTorch', 'OpenCV', 'C++']
    },
    {
      id: 'f_2',
      title: 'MLOps Specialist for High-Frequency Trading',
      company: 'Quantum Capital',
      match: 92,
      budget: '$150/hr',
      type: 'Hourly',
      duration: '1-3 months',
      posted: '5 hours ago',
      tags: ['Kubernetes', 'TensorFlow', 'CUDA']
    },
    {
      id: 'f_3',
      title: 'Fine-tune LLaMA 3 on Legal Corpus',
      company: 'Lexis AI',
      match: 85,
      budget: '$8,000',
      type: 'Fixed Price',
      duration: 'Est. 4 weeks',
      posted: '1 day ago',
      tags: ['NLP', 'HuggingFace', 'LoRA']
    }
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Job Feed</h1>
          <p className="text-secondary">AI-matched opportunities based on your skills.</p>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
          <input 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            type="text" 
            placeholder="Search for projects, skills, or clients..." 
            className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-xl focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <button className="bg-surface border border-border text-primary px-4 py-3 rounded-xl hover:bg-surface-hover transition-colors flex items-center gap-2">
          <Filter size={18} />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </div>

      <div className="space-y-4">
        {feedJobs.map(job => (
          <div key={job.id} className="glass-card p-6 flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-semibold text-primary">{job.title}</h3>
                <div className="flex items-center gap-1 bg-success/10 text-success border border-success/20 px-2 py-0.5 rounded-full text-xs font-medium">
                  <Sparkles size={12} />
                  {job.match}% Match
                </div>
              </div>
              <div className="text-sm text-secondary mb-4 flex items-center gap-4">
                <span>{job.company}</span>
                <span className="flex items-center gap-1"><Clock size={14}/> {job.posted}</span>
              </div>
              <p className="text-sm text-secondary mb-4 line-clamp-2">
                We are looking for an experienced engineer to help us scale our existing infrastructure. 
                The ideal candidate has strong experience with the required tech stack and a proven track record.
              </p>
              <div className="flex flex-wrap gap-2">
                {job.tags.map(tag => (
                  <span key={tag} className="bg-surface border border-border text-secondary text-xs px-2.5 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="md:w-48 flex flex-col justify-between items-start md:items-end border-t md:border-t-0 md:border-l border-border/50 pt-4 md:pt-0 md:pl-6">
              <div className="text-left md:text-right w-full mb-4 md:mb-0">
                <div className="font-bold text-lg text-primary">{job.budget}</div>
                <div className="text-xs text-secondary">{job.type} • {job.duration}</div>
              </div>
              <button 
                onClick={() => handleApply(job.id)}
                disabled={appliedJobs.has(job.id)}
                className={`w-full font-medium px-4 py-2 rounded-lg transition-colors ${
                  appliedJobs.has(job.id) 
                    ? 'bg-success/10 text-success border border-success/20 cursor-default'
                    : 'bg-primary text-background hover:bg-white'
                }`}
              >
                {appliedJobs.has(job.id) ? 'Applied ✓' : 'Apply Now'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

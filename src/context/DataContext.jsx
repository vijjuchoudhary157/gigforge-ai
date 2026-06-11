import React, { createContext, useContext, useState } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 'u_1',
    name: 'Alex Ventura',
    role: 'client', // can be 'client' or 'freelancer'
    company: 'Nexus AI',
    balance: 14250.00,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
  });

  const [jobs, setJobs] = useState([
    {
      id: 'j_1',
      title: 'Senior LLM Engineer for RAG Pipeline',
      status: 'active',
      budget: '$120/hr',
      applicants: 14,
      posted: '2d ago'
    },
    {
      id: 'j_2',
      title: 'Frontend React Developer (Vite/Tailwind)',
      status: 'draft',
      budget: '$65/hr',
      applicants: 0,
      posted: 'Just now'
    }
  ]);

  const [candidates, setCandidates] = useState([
    {
      id: 'c_1',
      jobId: 'j_1',
      name: 'Sarah Jenkins',
      matchScore: 98,
      status: 'interviewing',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    },
    {
      id: 'c_2',
      jobId: 'j_1',
      name: 'Marcus Ray',
      matchScore: 92,
      status: 'review',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus'
    }
  ]);

  const [messages, setMessages] = useState([
    {
      id: 'm_1',
      sender: 'Sarah Jenkins',
      text: 'Hi Alex! I reviewed the RAG architecture docs.',
      time: '10:42 AM',
      unread: true,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    },
    {
      id: 'm_2',
      sender: 'System',
      text: 'Your payment of $2,400.00 to Marcus Ray was successful.',
      time: 'Yesterday',
      unread: false,
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Sys'
    }
  ]);

  const toggleRole = () => {
    setUser(prev => ({
      ...prev,
      role: prev.role === 'client' ? 'freelancer' : 'client'
    }));
  };

  const addJob = (job) => {
    setJobs([{ ...job, id: `j_${Date.now()}` }, ...jobs]);
  };

  return (
    <DataContext.Provider value={{
      user,
      setUser,
      toggleRole,
      jobs,
      addJob,
      candidates,
      setCandidates,
      messages,
      setMessages
    }}>
      {children}
    </DataContext.Provider>
  );
};

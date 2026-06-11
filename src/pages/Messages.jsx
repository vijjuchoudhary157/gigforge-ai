import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Send, Phone, Video, MoreVertical, Search } from 'lucide-react';

export default function Messages() {
  const { messages } = useData();
  const [activeChat, setActiveChat] = useState(messages[0]);
  const [inputValue, setInputValue] = useState('');
  const [localChats, setLocalChats] = useState({});

  const handleSend = () => {
    if (!inputValue.trim() || !activeChat) return;
    
    const newMessage = {
      text: inputValue,
      isMe: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setLocalChats(prev => ({
      ...prev,
      [activeChat.id]: [...(prev[activeChat.id] || [{text: activeChat.text, isMe: false, time: activeChat.time}]), newMessage]
    }));
    
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  const currentChatHistory = activeChat ? (localChats[activeChat.id] || [{text: activeChat.text, isMe: false, time: activeChat.time}]) : [];

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex-1 flex gap-6 overflow-hidden max-h-[800px]">
        
        {/* Chat List */}
        <div className="w-80 flex flex-col glass-card overflow-hidden">
          <div className="p-4 border-b border-border/50">
            <h2 className="text-xl font-semibold tracking-tight mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={16} />
              <input 
                type="text" 
                placeholder="Search messages..." 
                className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {messages.map(msg => (
              <button 
                key={msg.id}
                onClick={() => setActiveChat(msg)}
                className={`w-full text-left p-4 flex items-start gap-3 hover:bg-surface/30 transition-colors border-l-2 ${
                  activeChat?.id === msg.id ? 'border-accent bg-surface/30' : 'border-transparent'
                }`}
              >
                <div className="relative">
                  <img src={msg.avatar} alt="" className="w-10 h-10 rounded-full border border-border object-cover bg-background" />
                  {msg.unread && <div className="absolute top-0 right-0 w-3 h-3 bg-accent rounded-full border-2 border-background"></div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-semibold text-sm truncate pr-2">{msg.sender}</span>
                    <span className="text-xs text-secondary flex-shrink-0">{msg.time}</span>
                  </div>
                  <p className={`text-xs truncate ${msg.unread ? 'text-primary font-medium' : 'text-secondary'}`}>
                    {msg.text}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 glass-card flex flex-col overflow-hidden">
          {activeChat ? (
            <>
              {/* Header */}
              <div className="h-16 border-b border-border/50 flex items-center justify-between px-6 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <img src={activeChat.avatar} alt="" className="w-8 h-8 rounded-full border border-border object-cover bg-background" />
                  <span className="font-semibold">{activeChat.sender}</span>
                </div>
                <div className="flex items-center gap-4 text-secondary">
                  <button className="hover:text-primary transition-colors"><Phone size={18} /></button>
                  <button className="hover:text-primary transition-colors"><Video size={18} /></button>
                  <button className="hover:text-primary transition-colors"><MoreVertical size={18} /></button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
                <div className="text-center text-xs text-secondary my-4">Today</div>
                {currentChatHistory.map((msg, i) => (
                  <div key={i} className={`flex items-start gap-3 ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                    {!msg.isMe && (
                      <img src={activeChat.avatar} alt="" className="w-8 h-8 rounded-full border border-border mt-1 object-cover bg-background" />
                    )}
                    <div className={`border border-border px-4 py-2 text-sm max-w-[80%] ${
                      msg.isMe 
                        ? 'bg-accent/10 border-accent/20 rounded-2xl rounded-tr-sm text-primary' 
                        : 'bg-surface rounded-2xl rounded-tl-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-border/50 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <input 
                    type="text" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message..." 
                    className="flex-1 bg-surface border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:border-accent transition-colors"
                  />
                  <button 
                    onClick={handleSend}
                    className="w-10 h-10 rounded-full bg-primary text-background flex items-center justify-center hover:bg-white transition-colors flex-shrink-0"
                  >
                    <Send size={16} className="ml-1" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-secondary">
              Select a conversation to start messaging
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}

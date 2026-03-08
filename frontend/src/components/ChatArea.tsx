'use client';

import React, { useState, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Send } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatArea() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    fetch('http://localhost:8080/api/chat')
      .then(res => res.json())
      .then(data => setMessages(data))
      .catch(err => console.error("Failed to fetch messages:", err));
  }, []);

  const renderContent = (content: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const match = part.match(/```(\w+)?\n([\s\S]*?)```/);
        const language = match?.[1] || 'text';
        const code = match?.[2] || '';
        return (
          <div key={i} className="my-4 rounded-lg overflow-hidden border border-[#333]">
            <SyntaxHighlighter language={language} style={vscDarkPlus} customStyle={{ margin: 0 }}>
              {code}
            </SyntaxHighlighter>
          </div>
        );
      }
      return <p key={i} className="whitespace-pre-wrap">{part}</p>;
    });
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-[#0a0a0a]">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-xl ${msg.role === 'user' ? 'bg-[#222] text-gray-200' : 'bg-transparent text-gray-300 border border-[#222]'}`}>
              {renderContent(msg.content)}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 border-t border-[#222]">
        <div className="relative max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="w-full bg-[#111] border border-[#333] rounded-full py-3 px-6 pr-12 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { MessageSquare, Folder, Settings, Plus } from 'lucide-react';

export default function Sidebar() {
  const sessions = ['Refactoring Auth', 'API Optimization', 'UI Updates'];

  return (
    <div className="w-64 h-screen bg-[#111] border-r border-[#222] flex flex-col">
      <div className="p-4 border-b border-[#222]">
        <button className="w-full flex items-center justify-center gap-2 bg-[#222] hover:bg-[#333] transition-colors py-2 rounded-md text-sm">
          <Plus size={16} /> New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Recent Chats</h3>
          <div className="space-y-1">
            {sessions.map((s, i) => (
              <div key={i} className="flex items-center gap-2 p-2 hover:bg-[#222] rounded cursor-pointer text-sm text-gray-300">
                <MessageSquare size={14} />
                <span className="truncate">{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Repositories</h3>
          <div className="space-y-1">
            <div className="flex items-center gap-2 p-2 hover:bg-[#222] rounded cursor-pointer text-sm text-gray-300">
              <Folder size={14} />
              <span>frontend-app</span>
            </div>
            <div className="flex items-center gap-2 p-2 hover:bg-[#222] rounded cursor-pointer text-sm text-gray-300">
              <Folder size={14} />
              <span>backend-api</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-[#222]">
        <div className="flex items-center gap-2 p-2 hover:bg-[#222] rounded cursor-pointer text-sm text-gray-300">
          <Settings size={14} />
          <span>Settings</span>
        </div>
      </div>
    </div>
  );
}

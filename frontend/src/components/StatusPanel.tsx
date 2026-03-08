'use client';

import React, { useState, useEffect } from 'react';
import { Activity, FileText, CheckCircle2 } from 'lucide-react';

interface StatusData {
  operation: string;
  progress: number;
  affected_files: string[];
}

export default function StatusPanel() {
  const [status, setStatus] = useState<StatusData | null>(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/status')
      .then(res => res.json())
      .then(data => setStatus(data))
      .catch(err => console.error("Failed to fetch status:", err));
  }, []);

  if (!status) return (
    <div className="w-80 h-screen bg-[#111] border-l border-[#222] p-4 flex items-center justify-center">
      <p className="text-gray-500 animate-pulse">Loading status...</p>
    </div>
  );

  return (
    <div className="w-80 h-screen bg-[#111] border-l border-[#222] flex flex-col">
      <div className="p-4 border-b border-[#222]">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <Activity size={16} className="text-blue-500" /> System Status
        </h2>
      </div>

      <div className="p-4 flex-1 overflow-y-auto space-y-6">
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs text-gray-400 font-medium">{status.operation}</span>
            <span className="text-xs text-blue-500">{status.progress}%</span>
          </div>
          <div className="w-full bg-[#222] h-1 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-500"
              style={{ width: `${status.progress}%` }}
            />
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Affected Files</h3>
          <div className="space-y-2">
            {status.affected_files.map((file, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-[#1a1a1a] rounded border border-[#222]">
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <FileText size={12} className="text-gray-500" />
                  <span>{file}</span>
                </div>
                <CheckCircle2 size={12} className="text-green-500" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-[#222] bg-[#151515]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-500">Last updated: Just now</span>
          <div className="flex items-center gap-1">
             <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
             <span className="text-[10px] text-gray-300">Live</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import Sidebar from '@/components/Sidebar';
import ChatArea from '@/components/ChatArea';
import StatusPanel from '@/components/StatusPanel';

export default function Home() {
  return (
    <main className="flex h-screen w-full overflow-hidden bg-[#0a0a0a] text-white">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Central Chat Area */}
      <ChatArea />

      {/* Right Status Panel */}
      <StatusPanel />
    </main>
  );
}

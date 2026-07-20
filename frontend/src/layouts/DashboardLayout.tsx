import { motion } from 'framer-motion';
import { Outlet } from 'react-router-dom';
import { useUIStore } from '@/store/uiStore';
import { useSessionManager } from '@/hooks/useSessionManager';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { CommandPalette } from '@/components/layout/CommandPalette';

export function DashboardLayout() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  useSessionManager();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div
        className="flex flex-col transition-[margin] duration-300"
        style={{ marginLeft: collapsed ? 72 : 256 }}
      >
        <Header />
        <main className="flex-1 p-4 lg:p-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
      <CommandPalette />
    </div>
  );
}

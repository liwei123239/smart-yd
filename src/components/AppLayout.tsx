import type { ReactNode } from 'react';
import AppSidebar from './AppSidebar';
import AppHeader from './AppHeader';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#faf8ff]">
      <AppSidebar />
      <AppHeader />
      <main
        className="min-h-screen"
        style={{ marginLeft: 260, marginTop: 64, padding: 24 }}
      >
        {children}
      </main>
    </div>
  );
}

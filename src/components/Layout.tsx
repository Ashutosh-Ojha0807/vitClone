import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar toggleSidebar={toggleSidebar} />
      
      <div style={{ display: 'flex', flex: 1, marginTop: '64px' }}>
        <Sidebar isOpen={isSidebarOpen} />
        
        <main 
          className="layout-main"
          style={{ 
            flex: 1, 
            marginLeft: isSidebarOpen ? '240px' : '60px',
            transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            padding: '2.5rem',
            backgroundColor: 'transparent'
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

import { Menu, Home, Bell, Star, ChevronDown } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface NavbarProps {
  toggleSidebar: () => void;
}

export default function Navbar({ toggleSidebar }: NavbarProps) {
  const { user } = useAuth();

  return (
    <header className="navbar" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '64px',
      backgroundColor: 'var(--bg-card)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 1.5rem',
      color: 'var(--text-main)',
      zIndex: 1000,
      boxShadow: 'var(--shadow-sm)'
    }}>
      {/* Left Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button 
          onClick={toggleSidebar} 
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'var(--text-main)', 
            cursor: 'pointer', 
            padding: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '8px',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-light)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <Menu size={24} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Modern Logo Box */}
          <div style={{ 
            width: '36px', height: '36px', 
            background: 'var(--primary)', 
            borderRadius: '8px', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            color: 'white', fontWeight: '800', fontSize: '1.1rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            V
          </div>
          <span style={{ 
            fontWeight: 700, 
            fontSize: '1.125rem', 
            letterSpacing: '0.5px',
            color: 'var(--text-main)',
          }}>
            VIT-AP UNIVERSITY
          </span>
        </div>
      </div>

      {/* Center Section */}
      <div className="nav-center-icons" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1, justifyContent: 'flex-start', paddingLeft: '3rem' }}>
        <Home size={20} className="nav-icon" style={{ cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'} />
        <Bell size={20} className="nav-icon" style={{ cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'} />
        <Star size={20} className="nav-icon" style={{ cursor: 'pointer', color: 'var(--text-muted)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'} />
        <button style={{ 
          background: 'var(--primary-light)', 
          border: '1px solid var(--border-focus)', 
          color: 'var(--primary)', 
          padding: '6px 14px', 
          borderRadius: '8px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.875rem',
          fontWeight: 600,
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
        >
          Quick Links <ChevronDown size={14} />
        </button>
      </div>

      {/* Right Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', padding: '0.5rem', borderRadius: '12px', transition: 'background-color 0.2s' }}
           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-light)'}
           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        <div style={{ 
          width: '36px', height: '36px', 
          borderRadius: '50%', 
          background: 'var(--border-color)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-main)', fontWeight: '600', fontSize: '1rem'
        }}>
          {user?.name?.charAt(0) || 'S'}
        </div>
        <div className="nav-profile-text" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)' }}>
            {user?.name || 'Student Name'}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
             <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>
              {user?.regNum || '23BCE7782'}
            </span>
            <ChevronDown size={14} />
          </div>
        </div>
      </div>
    </header>
  );
}

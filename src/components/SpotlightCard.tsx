import { Zap } from 'lucide-react';

interface SpotlightCardProps {
  badgeLabel: string;
  badgeCount?: number;
  message: string;
  onClick?: () => void;
}

export default function SpotlightCard({ badgeLabel, badgeCount, message, onClick }: SpotlightCardProps) {
  return (
    <div className="spotlight-card fade-in" onClick={onClick} style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      padding: '1.5rem',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      transition: 'all 0.2s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      e.currentTarget.style.borderColor = 'var(--border-focus)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      e.currentTarget.style.borderColor = 'var(--border-color)';
    }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span style={{ 
            background: 'var(--primary-light)', 
            color: 'var(--primary)', 
            padding: '4px 10px', 
            borderRadius: '4px', 
            fontSize: '0.75rem', 
            fontWeight: 600,
            whiteSpace: 'nowrap',
            border: '1px solid var(--border-focus)'
          }}>
            {badgeLabel}
          </span>
          {badgeCount !== undefined && badgeCount > 0 && (
            <span style={{
              background: 'var(--error)',
              color: 'white',
              borderRadius: '50%',
              width: '22px',
              height: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: '600'
            }}>
              {badgeCount}
            </span>
          )}
        </div>
        <Zap size={20} color="#f59e0b" style={{ fill: '#f59e0b', filter: 'drop-shadow(0 2px 4px rgba(245, 158, 11, 0.4))' }} />
      </div>

      <div style={{ 
        color: 'var(--text-main)', 
        fontSize: '0.95rem', 
        fontWeight: 500,
        lineHeight: 1.5
      }}>
        {message}
      </div>
    </div>
  );
}

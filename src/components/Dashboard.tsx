import { useNavigate } from 'react-router-dom';
import SpotlightCard from './SpotlightCard';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', animation: 'fadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }}>
      <h1 style={{ 
        fontSize: '1.5rem', 
        fontWeight: 600, 
        marginBottom: '1.5rem', 
        color: 'var(--text-main)'
      }}>
        Spotlight Overview
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '1.5rem',
        alignItems: 'stretch'
      }}>
        <SpotlightCard 
          badgeLabel="COE" 
          badgeCount={1} 
          message="Student Online Quiz URL 1 / Online Assessment Link 1" 
          onClick={() => navigate('/module/academics/time-table')}
        />
        <SpotlightCard 
          badgeLabel="EVENT" 
          message="Registrations open for Annual Tech Fest 2026! Click here to register." 
          onClick={() => navigate('/module/events/event-registration')}
        />
        <SpotlightCard 
          badgeLabel="EXAM" 
          badgeCount={3} 
          message="End Semester Examination schedule has been published." 
          onClick={() => navigate('/module/examination/exam-schedule')}
        />
        <SpotlightCard 
          badgeLabel="ADMIN" 
          message="Hostel fee payment deadline extended by one week." 
          onClick={() => navigate('/module/online-payments/payments')}
        />
        <SpotlightCard 
          badgeLabel="INFO" 
          message="Library hours extended during examination period." 
          onClick={() => navigate('/module/library/online-book-recommendation')}
        />
        <SpotlightCard 
          badgeLabel="PLACEMENT" 
          badgeCount={2}
          message="New internship opportunities posted by top tech companies." 
          onClick={() => navigate('/module/services/upload-offer-letter')}
        />
      </div>
    </div>
  );
}

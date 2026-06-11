import SprintHealthCard from '../components/dashboard/SprintHealthCard';
import AnomaliesCard from '../components/dashboard/AnomaliesCard';
import OpenPRsCard from '../components/dashboard/OpenPRsCard';

interface DashboardProps {
  onNavigateToChat: (context: string) => void;
}

const Dashboard = ({ onNavigateToChat }: DashboardProps) => {
  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', animation: 'fadeIn 0.5s ease' }}>
      <div className="dashboard-header">
        <div>
          <h2 className="page-title">Dashboard</h2>
          <p style={{ color: 'var(--color-muted)', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Overview of engineering health metrics.
          </p>
        </div>
        <div style={{ fontSize: '0.9rem', color: 'var(--color-muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="col-span-8" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ height: '350px' }}>
            <SprintHealthCard onNavigateToChat={onNavigateToChat} />
          </div>
          <div style={{ height: '400px' }}>
            <AnomaliesCard onNavigateToChat={onNavigateToChat} />
          </div>
        </div>

        <div className="col-span-4" style={{ height: '750px' }}>
          <OpenPRsCard onNavigateToChat={onNavigateToChat} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

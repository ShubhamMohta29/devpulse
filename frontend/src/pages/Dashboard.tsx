import SprintHealthCard from '../components/dashboard/SprintHealthCard';
import AnomaliesCard from '../components/dashboard/AnomaliesCard';
import OpenPRsCard from '../components/dashboard/OpenPRsCard';

const Dashboard = () => {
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
            <SprintHealthCard />
          </div>
          <div style={{ height: '400px' }}>
            <AnomaliesCard />
          </div>
        </div>
        
        <div className="col-span-4" style={{ height: '750px' }}>
          <OpenPRsCard />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

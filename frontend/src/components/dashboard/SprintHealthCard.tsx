import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import type { SprintHealth } from '../../api/client';
import { Target, Clock, AlertCircle, MessageSquare } from 'lucide-react';

interface SprintHealthCardProps {
  onNavigateToChat: (context: string) => void;
}

const SprintHealthCard = ({ onNavigateToChat }: SprintHealthCardProps) => {
  const [data, setData] = useState<SprintHealth | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSprintHealth = async () => {
      try {
        const response = await api.getSprintHealth();
        setData(response);
      } catch (error) {
        console.error('Error fetching sprint health:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSprintHealth();
  }, []);

  if (loading) {
    return <div className="glass-card" style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="loading-spinner">Loading...</div></div>;
  }

  if (!data || data.error) {
    return (
      <div className="glass-card" style={{ height: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-muted)' }}>
        <Target size={32} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
        <p>{data?.error || 'No active sprint data available.'}</p>
      </div>
    );
  }

  return (
    <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="card-header">
        <div>
          <h3 className="card-title">
            <Target style={{ color: 'var(--color-accent)' }} size={24} />
            Sprint Velocity
          </h3>
          <p className="card-subtitle">{data.sprint_name}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className={`badge ${data.is_on_track ? 'badge-good' : 'badge-warn'}`}>
            {data.is_on_track ? 'ON TRACK' : 'AT RISK'}
          </span>
          <button
            className="btn-ask-agent"
            onClick={() => onNavigateToChat(
              `Sprint "${data.sprint_name}" is currently ${data.is_on_track ? 'on track' : 'at risk'}. It is ${Math.round(data.pct_complete)}% complete against an expected ${Math.round(data.expected_pct_complete)}%, with ${data.days_remaining} days remaining. ${data.points_completed} of ${data.total_points} story points are done and ${data.tickets_blocked} ticket(s) are blocked. Can you give me an analysis and any recommendations?`
            )}
          >
            <MessageSquare size={12} />
            Ask Agent
          </button>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="sprint-stats-row">
          <div className="sprint-percent">{Math.round(data.pct_complete || 0)}%</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
            Expected: {Math.round(data.expected_pct_complete || 0)}%
          </div>
        </div>
        
        <div className="progress-track">
          <div 
            className="progress-expected"
            style={{ left: `${data.expected_pct_complete || 0}%` }}
          ></div>
          <div 
            className="progress-fill"
            style={{ 
              width: `${data.pct_complete}%`,
              background: data.is_on_track ? '' : 'var(--status-warn)',
              
            }}
          ></div>
        </div>

        <div className="sprint-metrics-grid">
          <div className="metric-box">
            <span className="metric-label">Remaining</span>
            <span className="metric-value" style={{ color: 'var(--color-accent)' }}>
              <Clock size={18} />
              {data.days_remaining}d
            </span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Points Done</span>
            <span className="metric-value">{data.points_completed}<span style={{color: 'var(--color-muted)', fontSize: '1rem'}}>/{data.total_points}</span></span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Blocked</span>
            <span className="metric-value" style={{ color: data.tickets_blocked > 0 ? 'var(--status-danger)' : 'var(--color-text)' }}>
              <AlertCircle size={18} />
              {data.tickets_blocked}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SprintHealthCard;

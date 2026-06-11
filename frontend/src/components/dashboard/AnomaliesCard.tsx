import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import type { Anomaly } from '../../api/client';
import { Activity, CheckCircle, MessageSquare } from 'lucide-react';

interface AnomaliesCardProps {
  onNavigateToChat: (context: string) => void;
}

const sevColor = (s: string) =>
  s === 'high' ? 'var(--status-danger)' : s === 'medium' ? 'var(--status-warn)' : 'var(--status-good)';

const AnomaliesCard = ({ onNavigateToChat }: AnomaliesCardProps) => {
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnomalies = async () => {
      try {
        const response = await api.getAnomalies();
        setAnomalies(response.anomalies || []);
      } catch (error) {
        console.error('Error fetching anomalies:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnomalies();
  }, []);

  if (loading) {
    return <div className="glass-card" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="loading-spinner">Analyzing Data...</div></div>;
  }

  return (
    <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="card-header">
        <h3 className="card-title" style={{ color: anomalies.length > 0 ? 'var(--status-warn)' : 'var(--color-text)' }}>
          <Activity style={{ color: anomalies.length > 0 ? 'var(--status-warn)' : 'var(--color-accent)' }} size={24} />
          Threat Detection
        </h3>
        <span className="badge badge-outline">{anomalies.length} alerts</span>
      </div>

      <div style={{ flex: 1 }}>
        {anomalies.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-muted)' }}>
            <CheckCircle size={48} style={{ marginBottom: '1rem', color: 'var(--status-good)', opacity: 0.8 }} />
            <p style={{ fontSize: '1.1rem' }}>All clear</p>
            <p style={{ fontSize: '0.85rem' }}>No active anomalies detected.</p>
          </div>
        ) : (
          <div className="data-list">
            {anomalies.map((anomaly) => (
              <div key={anomaly.anomaly_id} className="notification-item">
                <span className="notif-dot" style={{ background: sevColor(anomaly.severity) }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="notif-title">
                      {anomaly.metric_name.replace(/_/g, ' ')}
                    </span>
                    <button
                      className="btn-ask-agent"
                      onClick={() => onNavigateToChat(
                        `The "${anomaly.metric_name.replace(/_/g, ' ')}" metric has flagged a ${anomaly.severity} severity anomaly. Its current value is ${anomaly.metric_value} against a baseline mean of ${anomaly.baseline_mean.toFixed(1)} with a z-score of ${anomaly.z_score.toFixed(2)}. Can you explain what this means and what action, if any, should be taken?`
                      )}
                    >
                      <MessageSquare size={11} />
                      Ask Agent
                    </button>
                  </div>
                  <p className="notif-meta">
                    Value {anomaly.metric_value} · Baseline {anomaly.baseline_mean.toFixed(1)} · Z-score {anomaly.z_score.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnomaliesCard;

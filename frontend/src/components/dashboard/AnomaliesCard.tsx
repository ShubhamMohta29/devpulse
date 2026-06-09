import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import type { Anomaly } from '../../api/client';
import { Activity, AlertTriangle, Info, CheckCircle } from 'lucide-react';

const AnomaliesCard = () => {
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
        <span className="badge badge-outline">
          {anomalies.length} ALERTS
        </span>
      </div>

      <div style={{ flex: 1 }}>
        {anomalies.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-muted)' }}>
            <CheckCircle size={48} style={{ marginBottom: '1rem', color: 'var(--status-good)', opacity: 0.8 }} />
            <p style={{ fontSize: '1.1rem' }}>System Nominal</p>
            <p style={{ fontSize: '0.85rem' }}>No active anomalies detected.</p>
          </div>
        ) : (
          <div className="data-list">
            {anomalies.map((anomaly) => {
              const sevClass = anomaly.severity === 'high' ? 'danger' : anomaly.severity === 'medium' ? 'warn' : 'good';
              return (
                <div key={anomaly.anomaly_id} className={`list-item ${sevClass}`}>
                  <div style={{ marginTop: '2px' }}>
                    {anomaly.severity === 'high' ? <AlertTriangle size={20} style={{ color: 'var(--status-danger)' }} /> :
                     anomaly.severity === 'medium' ? <AlertTriangle size={20} style={{ color: 'var(--status-warn)' }} /> :
                     <Info size={20} style={{ color: 'var(--status-good)' }} />}
                  </div>
                  <div className="item-content">
                    <div className="item-header">
                      <h4 className="item-title">
                        {anomaly.metric_name.replace(/_/g, ' ').toUpperCase()}
                      </h4>
                      <span className={`badge badge-${sevClass}`} style={{ fontSize: '0.65rem' }}>
                        {anomaly.severity}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-muted)', marginBottom: '0.25rem' }}>
                      Value: <strong style={{ color: 'var(--color-text)' }}>{anomaly.metric_value}</strong> 
                      <span style={{ margin: '0 0.5rem', opacity: 0.5 }}>|</span>
                      Base: {anomaly.baseline_mean.toFixed(1)}
                    </div>
                    <div className="item-mono" style={{ display: 'inline-block' }}>
                      Z-SCORE: {anomaly.z_score.toFixed(2)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnomaliesCard;

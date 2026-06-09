import { useState } from 'react';
import { api } from '../api/client';
import { FileText, Play, CheckCircle } from 'lucide-react';

const Reports = () => {
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<{ id: string; message: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateDigest = async () => {
    try {
      setGenerating(true);
      setError(null);
      setResult(null);
      
      const response = await api.generateDigest();
      setResult({ id: response.digest_id, message: response.message });
    } catch (err: any) {
      console.error('Failed to generate digest:', err);
      setError(err.message || 'Failed to generate digest. Is the backend running?');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', animation: 'fadeIn 0.5s ease' }}>
      <div className="dashboard-header">
        <div>
          <h2 className="page-title">Trend Reports</h2>
          <p style={{ color: 'var(--color-muted)', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Generate and view engineering health reports.
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="col-span-4">
          <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(37, 99, 235, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <FileText size={24} />
              </div>
              <div>
                <h3 className="card-title">Daily Engineering Digest</h3>
                <p className="card-subtitle">Automated summary of PRs, commits, and sprint health</p>
              </div>
            </div>
            
            <p style={{ color: 'var(--color-muted)', marginBottom: '2rem', flex: 1, lineHeight: 1.6 }}>
              Trigger the daily digest job manually. This will analyze the latest data from BigQuery, 
              detect anomalies, and save a comprehensive report to the <code>agent_digests</code> table.
            </p>

            {result && (
              <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.3)', borderRadius: '12px', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <CheckCircle size={20} style={{ color: 'var(--status-good)', marginTop: '2px' }} />
                <div>
                  <div style={{ color: 'var(--status-good)', fontWeight: 600 }}>{result.message}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--status-good)', opacity: 0.8, fontFamily: 'var(--font-mono)', marginTop: '0.25rem' }}>ID: {result.id}</div>
                </div>
              </div>
            )}

            {error && (
              <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(255, 23, 68, 0.1)', border: '1px solid rgba(255, 23, 68, 0.3)', borderRadius: '12px', color: 'var(--status-danger)' }}>
                {error}
              </div>
            )}

            <button 
              onClick={handleGenerateDigest}
              disabled={generating}
              className="btn-cyber"
              style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
            >
              {generating ? (
                <>
                  <div className="sync-dot spin" style={{ color: '#000' }}></div>
                  PROCESSING...
                </>
              ) : (
                <>
                  <Play size={20} />
                  RUN DIGEST JOB
                </>
              )}
            </button>
          </div>
        </div>

        <div className="col-span-4">
          <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', opacity: 0.6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(37, 99, 235, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <FileText size={24} />
              </div>
              <div>
                <h3 className="card-title">Weekly Trend Report</h3>
                <p className="card-subtitle">Historical comparison of team velocity</p>
              </div>
            </div>
            
            <p style={{ color: 'var(--color-muted)', marginBottom: '2rem', flex: 1, lineHeight: 1.6 }}>
              Weekly trend report generation covering a 7-day time window. Output includes: PR merge rate, review cycle time, ticket completion rate, and sprint velocity over time.
            </p>

            <button disabled className="btn-cyber" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', background: 'transparent', border: '1px dashed var(--border-subtle)', color: 'var(--color-muted)' }}>
              COMING SOON
            </button>
          </div>
        </div>

        <div className="col-span-4">
          <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', opacity: 0.6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(37, 99, 235, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <FileText size={24} />
              </div>
              <div>
                <h3 className="card-title">Monthly Trend Report</h3>
                <p className="card-subtitle">Long-term view of team velocity</p>
              </div>
            </div>
            
            <p style={{ color: 'var(--color-muted)', marginBottom: '2rem', flex: 1, lineHeight: 1.6 }}>
              Monthly trend report generation covering a 30-day time window. Output includes: PR merge rate, review cycle time, ticket completion rate, and sprint velocity over time.
            </p>

            <button disabled className="btn-cyber" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', background: 'transparent', border: '1px dashed var(--border-subtle)', color: 'var(--color-muted)' }}>
              COMING SOON
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;

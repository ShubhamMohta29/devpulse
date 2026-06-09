import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { ConnectorStatusResponse } from '../api/client';
import { RefreshCw, CheckCircle2, AlertTriangle } from 'lucide-react';

const Header = () => {
  const [status, setStatus] = useState<ConnectorStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState<string | null>(null);

  const fetchStatus = async () => {
    try {
      setLoading(true);
      const data = await api.connectorsStatus();
      setStatus(data);
    } catch (error) {
      console.error('Failed to fetch connector status', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSync = async (connector: 'github' | 'jira') => {
    try {
      setSyncing(connector);
      await api.triggerSync(connector);
      await fetchStatus();
    } catch (error) {
      console.error(`Failed to sync ${connector}`, error);
    } finally {
      setSyncing(null);
    }
  };

  const renderStatus = (name: string, connector?: any) => {
    if (!connector) return null;

    const isStale = connector.is_stale;
    const Icon = isStale ? AlertTriangle : CheckCircle2;
    const colorClass = isStale ? 'status-warn' : 'status-good';

    return (
      <div className="sync-item">
        <span style={{ color: 'var(--color-muted)' }}>{name}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: `var(--${colorClass})` }}>
          <Icon size={14} />
          <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{isStale ? 'STALE' : 'OK'}</span>
        </div>
        <button 
          onClick={() => handleSync(name.toLowerCase() as any)}
          disabled={syncing === name.toLowerCase()}
          className="sync-btn"
          title={`Sync ${name}`}
        >
          <RefreshCw size={14} className={syncing === name.toLowerCase() ? 'spin' : ''} />
        </button>
      </div>
    );
  };

  return (
    <header className="top-header">
      <div style={{ color: 'var(--color-muted)', fontSize: '0.9rem' }}>
        Engineering Health Intelligence Agent
      </div>

      <div className="sync-status-pill">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.5px', color: 'var(--color-muted)' }}>
          <div className="sync-dot" style={{ color: loading ? 'var(--status-warn)' : 'var(--status-good)' }}></div>
          LIVE DATA
        </div>
        
        {loading && !status ? (
          <div style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>Checking nodes...</div>
        ) : (
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {renderStatus('GitHub', status?.github)}
            {renderStatus('Jira', status?.jira)}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

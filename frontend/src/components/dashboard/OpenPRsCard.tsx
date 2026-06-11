import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import type { OpenPR } from '../../api/client';
import { GitPullRequest, Clock, User, MessageSquare } from 'lucide-react';

interface OpenPRsCardProps {
  onNavigateToChat: (context: string) => void;
}

const OpenPRsCard = ({ onNavigateToChat }: OpenPRsCardProps) => {
  const [prs, setPrs] = useState<OpenPR[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPRs = async () => {
      try {
        const response = await api.getOpenPRs(3); // min age 3 days
        setPrs(response.prs || []);
      } catch (error) {
        console.error('Error fetching PRs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPRs();
  }, []);

  if (loading) {
    return <div className="glass-card" style={{ height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="loading-spinner">Fetching PRs...</div></div>;
  }

  return (
    <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="card-header">
        <h3 className="card-title">
          <GitPullRequest style={{ color: 'var(--color-accent)' }} size={24} />
          Stale Pull Requests
        </h3>
        <span className="badge badge-outline">
          {prs.length} &gt; 3 DAYS
        </span>
      </div>

      <div style={{ flex: 1 }}>
        {prs.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-muted)' }}>
            <GitPullRequest size={48} style={{ marginBottom: '1rem', color: 'var(--status-good)', opacity: 0.8 }} />
            <p style={{ fontSize: '1.1rem' }}>Codebase is Clean</p>
            <p style={{ fontSize: '0.85rem' }}>No stale PRs found.</p>
          </div>
        ) : (
          <div className="data-list" style={{ maxHeight: '650px' }}>
            {prs.map((pr) => (
              <div key={`${pr.repo_name}-${pr.pr_number}`} className="list-item">
                <div className="item-content">
                  <div className="item-header">
                    <h4 className="item-title" title={pr.title}>
                      {pr.title}
                    </h4>
                    <div className={`badge ${pr.age_days > 7 ? 'badge-danger' : 'badge-warn'}`} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={12} />
                      {pr.age_days}d
                    </div>
                  </div>
                  
                  <div className="item-meta" style={{ marginBottom: '0.75rem' }}>
                    <span className="item-mono">
                      {pr.repo_name}#{pr.pr_number}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <User size={14} />
                      {pr.author_login}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                    <span style={{ color: 'var(--color-muted)' }}>
                      State: <span style={{ color: 'var(--color-text)', textTransform: 'capitalize' }}>{pr.last_review_state || 'Pending'}</span>
                    </span>
                    {pr.last_reviewer && (
                      <span style={{ color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Reviewer: <span style={{ color: 'var(--color-text)' }}>{pr.last_reviewer}</span>
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
                    <button
                      className="btn-ask-agent"
                      onClick={() => onNavigateToChat(
                        `PR #${pr.pr_number} titled "${pr.title}" in repo ${pr.repo_name} was opened by ${pr.author_login} and has been open for ${pr.age_days} days. The review state is "${pr.last_review_state || 'pending'}"${pr.last_reviewer ? ` and the last reviewer was ${pr.last_reviewer}` : ''}. Why might this PR be stale and what should be done to move it forward?`
                      )}
                    >
                      <MessageSquare size={12} />
                      Ask Agent
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OpenPRsCard;

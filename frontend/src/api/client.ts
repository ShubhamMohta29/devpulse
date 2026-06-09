export const API_BASE = 'http://localhost:8000';

export interface QueryRequest {
  question: string;
  session_id?: string;
}

export interface QueryResponse {
  answer: string;
  session_id: string;
  latency_ms: number;
}

export interface ConnectorStatus {
  connector_id: string;
  name: string;
  service: string;
  status: string;
  last_successful_sync_at: string;
  is_stale: boolean;
  error?: string;
}

export interface ConnectorStatusResponse {
  github: ConnectorStatus;
  jira: ConnectorStatus;
}

export interface DigestResponse {
  digest_id: string;
  message: string;
}

export interface Anomaly {
  anomaly_id: string;
  detected_at: string;
  metric_name: string;
  metric_value: number;
  baseline_mean: number;
  baseline_stddev: number;
  z_score: number;
  severity: 'low' | 'medium' | 'high';
  entity_type: string;
  entity_id: string;
  resolved_at: string | null;
}

export interface SprintHealth {
  sprint_id: string;
  sprint_name: string;
  sprint_state: string;
  start_date: string;
  end_date: string;
  total_tickets: number;
  total_points: number;
  points_completed: number;
  points_remaining: number;
  tickets_done: number;
  tickets_blocked: number;
  days_remaining: number;
  pct_complete: number;
  expected_pct_complete: number;
  is_on_track: boolean;
  error?: string;
}

export interface OpenPR {
  pr_number: number;
  title: string;
  author_login: string;
  repo_name: string;
  age_days: number;
  age_bucket: string;
  last_reviewer: string;
  last_review_state: string;
  last_reviewed_at: string;
  created_at: string;
}

class ApiClient {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async health(): Promise<{ status: string; mock_mode: boolean; model: string }> {
    return this.request('/health');
  }

  async query(req: QueryRequest): Promise<QueryResponse> {
    return this.request('/query', {
      method: 'POST',
      body: JSON.stringify(req),
    });
  }

  async connectorsStatus(): Promise<ConnectorStatusResponse> {
    return this.request('/connectors/status');
  }

  async triggerSync(connector: 'github' | 'jira'): Promise<any> {
    return this.request(`/sync/trigger?connector=${connector}`, {
      method: 'POST',
    });
  }

  async generateDigest(): Promise<DigestResponse> {
    return this.request('/digest/generate', { method: 'POST' });
  }

  async getAnomalies(): Promise<{ anomalies: Anomaly[]; count: number }> {
    return this.request('/anomalies');
  }

  async getSprintHealth(): Promise<SprintHealth> {
    return this.request('/sprint/health');
  }

  async getOpenPRs(minAgeDays: number = 3): Promise<{ prs: OpenPR[]; min_age_days: number }> {
    return this.request(`/prs/open?min_age_days=${minAgeDays}`);
  }
}

export const api = new ApiClient();

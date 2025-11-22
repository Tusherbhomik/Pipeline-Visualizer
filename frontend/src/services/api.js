import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('github_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const auth = {
  getLoginUrl: () => `${API_BASE_URL}/auth/login`,
  
  getUser: async (token) => {
    const response = await api.get(`/auth/user?token=${token}`);
    return response.data;
  },
};

// GitHub endpoints
export const github = {
  getRepos: async (page = 1, perPage = 30) => {
    const response = await api.get('/github/repos', {
      params: { page, per_page: perPage },
    });
    return response.data;
  },

  getWorkflows: async (owner, repo) => {
    const response = await api.get(`/github/repos/${owner}/${repo}/workflows`);
    return response.data;
  },

  getWorkflowRuns: async (owner, repo, workflowId = null, perPage = 10) => {
    const response = await api.get(`/github/repos/${owner}/${repo}/runs`, {
      params: { workflow_id: workflowId, per_page: perPage },
    });
    return response.data;
  },

  getRunJobs: async (owner, repo, runId) => {
    const response = await api.get(`/github/repos/${owner}/${repo}/runs/${runId}/jobs`);
    return response.data;
  },

  getJobLogs: async (owner, repo, jobId) => {
    const response = await api.get(`/github/repos/${owner}/${repo}/jobs/${jobId}/logs`);
    return response.data;
  },
};

export default api;

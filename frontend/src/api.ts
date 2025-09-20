// src/api.ts
import axios from 'axios';
import { DocumentMeta, Report, Usage } from './types';

const api = axios.create({
	baseURL: '/api',
	timeout: 30000,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sra-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sra-token');
      localStorage.removeItem('sra-auth');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const ApiClient = {
	// Authentication methods
	async login(email: string, password: string) {
		try {
			const res = await api.post('/auth/login', { email, password });
			localStorage.setItem('sra-token', res.data.access_token);
			localStorage.setItem('sra-auth', 'true');
			return res.data;
		} catch (error) {
			throw new Error('Login failed');
		}
	},

	async signup(email: string, username: string, password: string) {
		try {
			const res = await api.post('/auth/signup', { email, username, password });
			localStorage.setItem('sra-token', res.data.access_token);
			localStorage.setItem('sra-auth', 'true');
			return res.data;
		} catch (error) {
			throw new Error('Signup failed');
		}
	},

	async googleAuth(token: string) {
		try {
			const res = await api.post('/auth/google', { token });
			localStorage.setItem('sra-token', res.data.access_token);
			localStorage.setItem('sra-auth', 'true');
			return res.data;
		} catch (error) {
			throw new Error('Google auth failed');
		}
	},

	async getMe() {
		try {
			const res = await api.get('/auth/me');
			return res.data;
		} catch (error) {
			return null;
		}
	},

	async logout() {
		localStorage.removeItem('sra-token');
		localStorage.removeItem('sra-auth');
		await api.post('/auth/logout');
	},

	// Admin methods
	async getAdminStats() {
		try {
			const res = await api.get('/admin/stats');
			return res.data;
		} catch (error) {
			throw new Error('Admin access required');
		}
	},

	async getAllUsers() {
		try {
			const res = await api.get('/admin/users');
			return res.data;
		} catch (error) {
			throw new Error('Admin access required');
		}
	},
	async upload(files: File[]): Promise<{ documents: DocumentMeta[] }> {
		const form = new FormData();
		files.forEach((f) => form.append('files', f));
		try {
			const res = await api.post('/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
			return res.data;
		} catch {
			return { documents: [] };
		}
	},
  async ask(question: string, sources?: string[]): Promise<{ report: Report }> {
    try {
      const res = await api.post('/ask', { question, sources });
      return res.data;
    } catch (error) {
      console.error('Ask API error:', error);
      // Return a proper error report instead of mock data
      return {
        report: {
          id: 'error',
          question,
          answer: {
            tldr: 'Error: Unable to generate report. Please check backend connection.',
            keyTakeaways: ['Backend connection failed', 'Please restart the backend server'],
            evidence: [],
            suggestedNextReads: [],
          },
          citations: [],
          created_at: new Date().toISOString(),
        },
      };
    }
  },
    async documents(userId = 'demo') {
        try { const r = await api.get(`/documents/${userId}`); return r.data.documents as DocumentMeta[]; }
        catch { const { mockDocuments } = await import('./lib/mock'); return mockDocuments; }
      },
	async usage(userId = 'demo'): Promise<Usage> {
		try {
			const res = await api.get(`/usage/${userId}`);
			return res.data;
		} catch {
			const { mockUsage } = await import('./lib/mock');
			return mockUsage;
		}
	},
	async history(userId = 'demo'): Promise<{ reports: Report[] }> {
		try {
			const res = await api.get(`/history/${userId}`);
			return res.data;
		} catch {
			const { mockReports } = await import('./lib/mock');
			return { reports: mockReports };
		}
	},
  async export(reportId: string, kind: 'pdf' | 'docx' | 'pptx'): Promise<{ url: string }> {
    try {
      const res = await api.post(`/export/${reportId}`, { kind });
      return res.data;
    } catch (error) {
      console.error('Export error:', error);
      return { url: '#' };
    }
  },
	async pathwayStatus(): Promise<{ updated_at: string }> {
		try {
			const res = await api.get('/pathway/status');
			return res.data;
		} catch {
			return { updated_at: new Date().toISOString() };
		}
	},
};
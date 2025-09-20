import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { ApiClient } from '../api';

export default function Login({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await ApiClient.login(email, password);
      onSuccess();
    } catch (err) {
      setError('Invalid credentials. Try admin@example.com / admin123 or user@example.com / user123');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await ApiClient.googleAuth('mock_google_token');
      onSuccess();
    } catch (err) {
      setError('Google login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Smart Research Assistant</h1>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
          Your account is not present. Please sign in to continue.
        </p>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="admin@example.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="admin123"
              required
            />
          </div>

          {error && (
            <div className="text-red-600 text-sm text-center">{error}</div>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-4 text-center">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Or</div>
          <Button variant="secondary" onClick={handleGoogleLogin} className="w-full" disabled={loading}>
            Continue with Google
          </Button>
        </div>

        <div className="mt-6 text-center">
          <a href="/signup" className="text-blue-600 hover:underline">
            Don't have an account? Sign up
          </a>
        </div>

        <div className="mt-4 text-xs text-gray-500 text-center">
          Demo accounts:<br/>
          Admin: admin@example.com / admin123<br/>
          User: user@example.com / user123
        </div>
      </Card>
    </div>
  );
}
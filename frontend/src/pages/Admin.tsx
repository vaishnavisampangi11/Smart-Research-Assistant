import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { ApiClient } from '../api';

interface AdminStats {
  total_users: number;
  total_reports: number;
  total_documents: number;
  total_questions: number;
  total_credits: number;
  recent_activity: any[];
}

interface User {
  id: string;
  email: string;
  username: string;
  role: string;
  reports_count: number;
  questions_count: number;
  last_active: string;
}

export default function Admin() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      const [statsData, usersData] = await Promise.all([
        ApiClient.getAdminStats(),
        ApiClient.getAllUsers()
      ]);
      setStats(statsData);
      setUsers(usersData.users);
    } catch (err) {
      setError('Admin access required');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container my-6">
        <Card>
          <div className="text-center py-8">Loading admin dashboard...</div>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-6">
        <Card>
          <div className="text-center py-8 text-red-600">{error}</div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container my-6 space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="text-2xl font-bold text-blue-600">{stats?.total_users || 0}</div>
          <div className="text-sm text-gray-600">Total Users</div>
        </Card>
        <Card>
          <div className="text-2xl font-bold text-green-600">{stats?.total_reports || 0}</div>
          <div className="text-sm text-gray-600">Total Reports</div>
        </Card>
        <Card>
          <div className="text-2xl font-bold text-purple-600">{stats?.total_documents || 0}</div>
          <div className="text-sm text-gray-600">Total Documents</div>
        </Card>
        <Card>
          <div className="text-2xl font-bold text-orange-600">{stats?.total_questions || 0}</div>
          <div className="text-sm text-gray-600">Total Questions</div>
        </Card>
      </div>

      {/* Users Table */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">Users</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Email</th>
                <th className="text-left py-2">Username</th>
                <th className="text-left py-2">Role</th>
                <th className="text-left py-2">Reports</th>
                <th className="text-left py-2">Questions</th>
                <th className="text-left py-2">Last Active</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b">
                  <td className="py-2">{user.email}</td>
                  <td className="py-2">{user.username}</td>
                  <td className="py-2">
                    <span className={`px-2 py-1 rounded text-xs ${
                      user.role === 'admin' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-2">{user.reports_count}</td>
                  <td className="py-2">{user.questions_count}</td>
                  <td className="py-2">{new Date(user.last_active).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-2">
          {stats?.recent_activity?.length ? (
            stats.recent_activity.map((activity, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b">
                <div>
                  <div className="font-medium">{activity.question}</div>
                  <div className="text-sm text-gray-600">
                    {new Date(activity.created_at).toLocaleString()}
                  </div>
                </div>
                <Button variant="secondary" size="sm">
                  View
                </Button>
              </div>
            ))
          ) : (
            <div className="text-center py-4 text-gray-500">No recent activity</div>
          )}
        </div>
      </Card>
    </div>
  );
}

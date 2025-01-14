import React, { useEffect, useState } from 'react';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';
import { TaskService } from '../services/api';
import type { TaskAnalytics } from '../types';

const Analytics: React.FC = () => {
  const [analytics, setAnalytics] = useState<TaskAnalytics | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      const data = await TaskService.getTaskAnalytics();
      setAnalytics(data);
    };
    fetchAnalytics();
  }, []);

  if (!analytics) return null;

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800">Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-semibold text-gray-800">Task Overview</h3>
          </div>
          <div className="mt-4 space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Total Tasks</span>
                <span className="font-medium">{analytics.totalTasks}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full">
                <div
                  className="h-full bg-indigo-600 rounded-full"
                  style={{ width: '100%' }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Completed</span>
                <span className="font-medium">{analytics.completedTasks}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full">
                <div
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${(analytics.completedTasks / analytics.totalTasks) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Pending</span>
                <span className="font-medium">{analytics.pendingTasks}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full">
                <div
                  className="h-full bg-yellow-500 rounded-full"
                  style={{ width: `${(analytics.pendingTasks / analytics.totalTasks) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <PieChart className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-800">Categories</h3>
          </div>
          <div className="mt-4 space-y-3">
            {Object.entries(analytics.tasksByCategory).map(([category, count]) => (
              <div key={category}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{category}</span>
                  <span className="font-medium">{count}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full">
                  <div
                    className="h-full bg-purple-600 rounded-full"
                    style={{ width: `${(count / analytics.totalTasks) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-800">Weekly Progress</h3>
          </div>
          <div className="mt-4 space-y-3">
            {analytics.weeklyProgress.map((progress) => (
              <div key={progress.date}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">
                    {new Date(progress.date).toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <span className="font-medium">{progress.completed}/{progress.total}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: `${(progress.completed / progress.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
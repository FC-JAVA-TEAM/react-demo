import React from 'react';
import { Target, Clock, Trophy, Zap, BookOpen, Brain } from 'lucide-react';
import Calendar from './Calendar';
import Analytics from './Analytics';

const Dashboard = () => {
  const stats = [
    { label: 'Study Streak', value: '5 days', icon: Zap, color: 'text-yellow-500' },
    { label: 'Total Points', value: '2,450', icon: Trophy, color: 'text-purple-500' },
    { label: 'Focus Time', value: '12.5 hrs', icon: Clock, color: 'text-green-500' },
    { label: 'Tasks Done', value: '28', icon: Target, color: 'text-blue-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Calendar />
        <Analytics />
      </div>
    </div>
  );
};

export default Dashboard;
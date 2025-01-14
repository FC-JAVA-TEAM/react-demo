import React, { useState } from 'react';
import { BookOpen, Trophy, Target, Flame, Calendar, BarChart3, Award } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Streaks from './components/Streaks';
import Achievements from './components/Achievements';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'streaks' && <Streaks />}
        {activeTab === 'achievements' && <Achievements />}
      </main>
    </div>
  );
}

export default App;
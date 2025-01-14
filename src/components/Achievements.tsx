import React from 'react';
import { Trophy, Star, Target, Zap, Award, BookOpen } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: 'Study Champion',
      description: 'Complete 30 study sessions',
      progress: 80,
      points: 500,
      color: 'text-yellow-500',
    },
    {
      icon: Star,
      title: 'Perfect Week',
      description: 'Study every day for a week',
      progress: 60,
      points: 300,
      color: 'text-purple-500',
    },
    {
      icon: Target,
      title: 'Focus Master',
      description: 'Complete 10 hours of focused study',
      progress: 45,
      points: 200,
      color: 'text-blue-500',
    },
    {
      icon: Zap,
      title: 'Quick Learner',
      description: 'Complete 5 tasks in one day',
      progress: 100,
      points: 150,
      color: 'text-green-500',
      completed: true,
    },
  ];

  const levels = [
    { name: 'Novice Scholar', points: 0 },
    { name: 'Dedicated Student', points: 1000 },
    { name: 'Knowledge Seeker', points: 2500 },
    { name: 'Academic Master', points: 5000 },
    { name: 'Learning Legend', points: 10000 },
  ];

  const currentPoints = 2450;
  const currentLevel = levels.findIndex(level => currentPoints < level.points) - 1;
  const nextLevel = levels[currentLevel + 1];
  const progress = ((currentPoints - levels[currentLevel].points) / 
    (nextLevel.points - levels[currentLevel].points)) * 100;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Achievements</h2>
        
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Award className="w-8 h-8 text-indigo-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{levels[currentLevel].name}</h3>
              <p className="text-sm text-gray-500">Level {currentLevel + 1}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">{currentPoints} points</span>
              <span className="text-gray-500">{nextLevel.points} points</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-gray-500">
              {nextLevel.points - currentPoints} points until {nextLevel.name}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.title}
                className={`bg-white rounded-xl p-6 shadow-sm ${
                  achievement.completed ? 'border-2 border-green-500' : ''
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <Icon className={`w-6 h-6 ${achievement.color}`} />
                  <div>
                    <h3 className="font-semibold text-gray-800">{achievement.title}</h3>
                    <p className="text-sm text-gray-500">{achievement.description}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Progress</span>
                    <span className="text-gray-500">{achievement.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        achievement.completed ? 'bg-green-500' : 'bg-indigo-600'
                      }`}
                      style={{ width: `${achievement.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{achievement.points} points</span>
                    {achievement.completed && (
                      <span className="text-sm font-medium text-green-500">Completed!</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Achievements;
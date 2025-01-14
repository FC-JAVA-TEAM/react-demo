import React from 'react';
import { Calendar as CalendarIcon, CheckCircle, XCircle, Trophy } from 'lucide-react';

const Streaks = () => {
  // Mock data for the calendar
  const currentStreak = 5;
  const longestStreak = 12;
  const daysInMonth = 31;
  const completedDays = [1, 2, 3, 4, 5, 8, 9, 10, 15, 16, 17, 18, 19];
  const missedDays = [6, 7, 11, 12];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Study Streaks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <CalendarIcon className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-semibold text-gray-800">Current Streak</h3>
            </div>
            <p className="text-3xl font-bold text-indigo-600">{currentStreak} days</p>
            <p className="text-sm text-gray-500 mt-1">Keep it up! You're doing great!</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <h3 className="text-lg font-semibold text-gray-800">Longest Streak</h3>
            </div>
            <p className="text-3xl font-bold text-yellow-500">{longestStreak} days</p>
            <p className="text-sm text-gray-500 mt-1">Your personal best!</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">March 2024</h3>
          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const isCompleted = completedDays.includes(day);
              const isMissed = missedDays.includes(day);
              
              return (
                <div
                  key={day}
                  className={`aspect-square rounded-lg flex items-center justify-center ${
                    isCompleted || isMissed ? 'bg-gray-50' : ''
                  }`}
                >
                  <div className="relative">
                    <span className="text-sm font-medium text-gray-700">{day}</span>
                    {isCompleted && (
                      <CheckCircle className="w-4 h-4 text-green-500 absolute -top-2 -right-2" />
                    )}
                    {isMissed && (
                      <XCircle className="w-4 h-4 text-red-500 absolute -top-2 -right-2" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Streaks;
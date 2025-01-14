import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CalendarDay } from '../types';

const Calendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    const days: CalendarDay[] = [];
    
    // Add empty days for padding
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push({
        date: '',
        tasks: [],
        isToday: false,
        isSelected: false,
        hasCompletedTasks: false,
        hasPendingTasks: false
      });
    }
    
    // Add actual days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push({
        date: date.toISOString(),
        tasks: [],
        isToday: date.toDateString() === new Date().toDateString(),
        isSelected: date.toDateString() === selectedDate.toDateString(),
        hasCompletedTasks: Math.random() > 0.5,
        hasPendingTasks: Math.random() > 0.5
      });
    }
    
    return days;
  };

  const days = getDaysInMonth(currentDate);
  const monthYear = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h3 className="text-lg font-semibold text-gray-800">{monthYear}</h3>
        <button
          onClick={nextMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
        
        {days.map((day, index) => (
          <div
            key={index}
            className={`aspect-square rounded-lg ${
              day.date
                ? 'cursor-pointer hover:bg-gray-50'
                : 'bg-transparent cursor-default'
            } ${day.isSelected ? 'bg-indigo-50' : ''} ${
              day.isToday ? 'border-2 border-indigo-500' : ''
            }`}
            onClick={() => day.date && setSelectedDate(new Date(day.date))}
          >
            {day.date && (
              <div className="h-full p-1">
                <div className="text-sm font-medium text-gray-700">
                  {new Date(day.date).getDate()}
                </div>
                <div className="mt-1 flex gap-1 justify-center">
                  {day.hasCompletedTasks && (
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  )}
                  {day.hasPendingTasks && (
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
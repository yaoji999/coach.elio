import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAI } from '../contexts/AIContext';
import ThemeToggle from './ThemeToggle';
import AvatarSelector from './AvatarSelector';
import ProgressChart from './ProgressChart';
import NotificationCenter from './NotificationCenter';

const Dashboard = ({ userProfile, onNavigate }) => {
  const [activeSection, setActiveSection] = useState('overview');
  const [progressData, setProgressData] = useState({
    weeklyProgress: 65,
    totalWorkouts: 12,
    streakDays: 7,
    completedMeals: 18,
    stars: 4,
    level: 'Normal',
    nextLevelProgress: 75
  });

  // Simulate progress updates
  useEffect(() => {
    const interval = setInterval(() => {
      setProgressData(prev => ({
        ...prev,
        weeklyProgress: Math.min(100, prev.weeklyProgress + Math.random() * 2),
        totalWorkouts: prev.totalWorkouts + (Math.random() > 0.8 ? 1 : 0),
        streakDays: Math.max(1, prev.streakDays + (Math.random() > 0.9 ? 1 : 0)),
        completedMeals: prev.completedMeals + (Math.random() > 0.7 ? 1 : 0)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getTodayDate = () => {
    return new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const quickStats = {
    todayCalories: 1850,
    exercisesCompleted: 2,
    waterIntake: 6,
    sleepHours: 7.5
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-green-600">ELIO</h1>
              <span className="ml-4 text-gray-500">|</span>
              <span className="ml-4 text-gray-700">Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-5a5 5 0 110-10h5" />
                </svg>
              </button>
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-medium text-sm">
                  {userProfile?.name?.charAt(0) || 'U'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section with Progress */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-8 text-white mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                {getGreeting()}, {userProfile?.name || 'User'}! 👋
              </h2>
              <p className="text-green-100 text-lg">{getTodayDate()}</p>
            </div>
            
            {/* Star Rating */}
            <div className="text-right">
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-6 h-6 ${i < progressData.stars ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-green-100 text-sm">Level: {progressData.level}</p>
            </div>
          </div>
          
          {/* Weekly Progress Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-100 text-sm">Weekly Progress</span>
              <span className="text-white font-semibold">{Math.round(progressData.weeklyProgress)}%</span>
            </div>
            <div className="w-full bg-green-500/30 rounded-full h-3">
              <div
                className="bg-white rounded-full h-3 transition-all duration-500 ease-out"
                style={{ width: `${progressData.weeklyProgress}%` }}
              ></div>
            </div>
          </div>
          
          {/* Level Progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-100 text-sm">Progress to Next Level</span>
              <span className="text-white font-semibold">{progressData.nextLevelProgress}%</span>
            </div>
            <div className="w-full bg-green-500/30 rounded-full h-2">
              <div
                className="bg-yellow-400 rounded-full h-2 transition-all duration-500 ease-out"
                style={{ width: `${progressData.nextLevelProgress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: '📊' },
              { id: 'nutrition', label: 'Nutrition', icon: '🍎' },
              { id: 'exercises', label: 'Exercises', icon: '💪' },
              { id: 'progress', label: 'Progress', icon: '📈' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`flex items-center px-3 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  activeSection === tab.id
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content based on active section */}
        {activeSection === 'overview' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Enhanced Quick Stats Cards */}
              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Today's Calories</p>
                    <p className="text-2xl font-semibold text-gray-900">{quickStats.todayCalories}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Workouts Done</p>
                    <p className="text-2xl font-semibold text-gray-900">{progressData.totalWorkouts}</p>
                    <p className="text-xs text-green-600">+2 this week</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Streak</p>
                    <p className="text-2xl font-semibold text-gray-900">{progressData.streakDays} days</p>
                    <p className="text-xs text-purple-600">Keep it up!</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.168 18.477 18.582 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Healthy Meals</p>
                    <p className="text-2xl font-semibold text-gray-900">{progressData.completedMeals}</p>
                    <p className="text-xs text-orange-600">Great choices!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement Section */}
            <div className="bg-white rounded-xl p-6 shadow-sm border mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">🏆 Recent Achievements</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Week Champion</p>
                    <p className="text-sm text-gray-600">Completed all workouts</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Nutrition Master</p>
                    <p className="text-sm text-gray-600">Healthy eating streak</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Level Up!</p>
                    <p className="text-sm text-gray-600">Reached {progressData.level}</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button 
            onClick={() => onNavigate('nutrition')}
            className="bg-white rounded-lg p-6 shadow-sm border hover:shadow-md transition-shadow duration-200"
          >
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍎</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">View Nutrition Plan</h3>
              <p className="text-gray-600 text-sm">See your personalized daily meals and calories</p>
            </div>
          </button>

          <button 
            onClick={() => setActiveSection('exercises')}
            className="bg-white rounded-lg p-6 shadow-sm border hover:shadow-md transition-shadow duration-200"
          >
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💪</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Today's Exercises</h3>
              <p className="text-gray-600 text-sm">Watch videos and complete your workout</p>
            </div>
          </button>

          <button 
            onClick={() => setActiveSection('progress')}
            className="bg-white rounded-lg p-6 shadow-sm border hover:shadow-md transition-shadow duration-200"
          >
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Progress</h3>
              <p className="text-gray-600 text-sm">Monitor your fitness journey and achievements</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
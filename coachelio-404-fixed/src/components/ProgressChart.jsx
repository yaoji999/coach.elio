import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const ProgressChart = ({ data, type = 'weekly', className = '' }) => {
  const { t } = useLanguage();
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Sample data generation for demo
  const generateChartData = (period) => {
    const now = new Date();
    const data = [];
    
    if (period === 'week') {
      for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        data.push({
          label: date.toLocaleDateString('fr-FR', { weekday: 'short' }),
          value: Math.floor(Math.random() * 40) + 60,
          date: date
        });
      }
    } else if (period === 'month') {
      for (let i = 29; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        data.push({
          label: date.getDate(),
          value: Math.floor(Math.random() * 30) + 50,
          date: date
        });
      }
    }
    
    return data;
  };

  const chartData = generateChartData(selectedPeriod);
  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg ${className}`}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {t('progressChart') || 'Progress Chart'}
        </h3>
        
        {/* Period Selector */}
        <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
          <button
            onClick={() => setSelectedPeriod('week')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              selectedPeriod === 'week'
                ? 'bg-green-600 text-white'
                : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {t('week') || 'Week'}
          </button>
          <button
            onClick={() => setSelectedPeriod('month')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              selectedPeriod === 'month'
                ? 'bg-green-600 text-white'
                : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {t('month') || 'Month'}
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64">
        <svg className="w-full h-full" viewBox="0 0 400 200">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="40" height="20" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="400" height="200" fill="url(#grid)" />
          
          {/* Chart line */}
          <polyline
            fill="none"
            stroke="#16a34a"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={chartData.map((point, index) => 
              `${(index / (chartData.length - 1)) * 380 + 10},${190 - (point.value / maxValue) * 180}`
            ).join(' ')}
          />
          
          {/* Data points */}
          {chartData.map((point, index) => (
            <g key={index}>
              <circle
                cx={(index / (chartData.length - 1)) * 380 + 10}
                cy={190 - (point.value / maxValue) * 180}
                r="4"
                fill="#16a34a"
                className="hover:r-6 transition-all duration-200 cursor-pointer"
              />
              
              {/* Tooltip on hover */}
              <text
                x={(index / (chartData.length - 1)) * 380 + 10}
                y={190 - (point.value / maxValue) * 180 - 10}
                textAnchor="middle"
                className="text-xs fill-gray-600 dark:fill-gray-300 opacity-0 hover:opacity-100 transition-opacity"
              >
                {point.value}%
              </text>
            </g>
          ))}
        </svg>
        
        {/* X-axis labels */}
        <div className="flex justify-between mt-2 px-2">
          {chartData.filter((_, index) => index % Math.ceil(chartData.length / 7) === 0).map((point, index) => (
            <span key={index} className="text-xs text-gray-500 dark:text-gray-400">
              {point.label}
            </span>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t dark:border-gray-700">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">
            {Math.round(chartData.reduce((acc, curr) => acc + curr.value, 0) / chartData.length)}%
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {t('average') || 'Average'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            {Math.max(...chartData.map(d => d.value))}%
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {t('best') || 'Best'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-600">
            {chartData.filter(d => d.value >= 80).length}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {t('excellentDays') || 'Excellent Days'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressChart;
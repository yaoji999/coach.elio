import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

const WeeklyNutritionPlan = ({ userProfile, onBack, onContinue }) => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [selectedTab, setSelectedTab] = useState('nutrition');

  // Sample 7-day meal plan data
  const weeklyMealPlan = {
    Monday: {
      breakfast: { name: 'Breakfast quinoa', calories: 350, description: 'Quinoa bowl with fruits and nuts' },
      lunch: { name: 'Chickpea salad sandwich', calories: 420, description: 'Fresh chickpea salad in whole grain bread' },
      dinner: { name: 'Plant-based bowl', calories: 480, description: 'Mixed vegetables with plant protein' },
      snack: { name: 'Vegan smoothie', calories: 180, description: 'Fresh fruit and plant milk smoothie' }
    },
    Tuesday: {
      breakfast: { name: 'Vegan protein shake', calories: 320, description: 'Plant protein with berries and spinach' },
      lunch: { name: 'Black bean tacos', calories: 450, description: 'Spiced black beans in corn tortillas' },
      dinner: { name: 'Vegan stir-fry noodles', calories: 520, description: 'Asian-style vegetables with rice noodles' },
      snack: { name: 'Trail mix', calories: 200, description: 'Mixed nuts, seeds, and dried fruits' }
    },
    Wednesday: {
      breakfast: { name: 'Granola bowl', calories: 380, description: 'Homemade granola with plant yogurt' },
      lunch: { name: 'Stuffed bell peppers', calories: 410, description: 'Peppers filled with quinoa and vegetables' },
      dinner: { name: 'Stuffed eggplant', calories: 460, description: 'Mediterranean-style stuffed eggplant' },
      snack: { name: 'Dried fruits', calories: 150, description: 'Mixed dried fruits and nuts' }
    },
    Thursday: {
      breakfast: { name: 'Chia pudding', calories: 340, description: 'Overnight chia seeds with almond milk' },
      lunch: { name: 'Buddha bowl', calories: 480, description: 'Colorful mix of grains and vegetables' },
      dinner: { name: 'Lentil curry', calories: 490, description: 'Spiced red lentils with coconut milk' },
      snack: { name: 'Energy balls', calories: 160, description: 'Date and nut energy balls' }
    },
    Friday: {
      breakfast: { name: 'Avocado toast', calories: 360, description: 'Whole grain bread with avocado and seeds' },
      lunch: { name: 'Quinoa salad', calories: 440, description: 'Mediterranean quinoa with vegetables' },
      dinner: { name: 'Vegetable pasta', calories: 510, description: 'Whole wheat pasta with seasonal vegetables' },
      snack: { name: 'Fruit bowl', calories: 120, description: 'Fresh seasonal fruits' }
    },
    Saturday: {
      breakfast: { name: 'Smoothie bowl', calories: 390, description: 'Thick smoothie topped with granola' },
      lunch: { name: 'Veggie wrap', calories: 400, description: 'Colorful vegetables in a whole grain wrap' },
      dinner: { name: 'Mushroom risotto', calories: 480, description: 'Creamy risotto with wild mushrooms' },
      snack: { name: 'Hummus & veggies', calories: 140, description: 'Fresh vegetables with homemade hummus' }
    },
    Sunday: {
      breakfast: { name: 'Pancakes', calories: 420, description: 'Fluffy vegan pancakes with berries' },
      lunch: { name: 'Soup & salad', calories: 350, description: 'Vegetable soup with mixed green salad' },
      dinner: { name: 'Stuffed portobello', calories: 470, description: 'Grilled portobello with herb stuffing' },
      snack: { name: 'Dark chocolate', calories: 100, description: 'Small portion of dark chocolate' }
    }
  };

  // Day-specific colors
  const dayColors = {
    Monday: 'from-blue-500 to-cyan-500',
    Tuesday: 'from-green-500 to-emerald-500',
    Wednesday: 'from-yellow-500 to-orange-500',
    Thursday: 'from-red-500 to-rose-500',
    Friday: 'from-indigo-500 to-purple-500',
    Saturday: 'from-teal-500 to-green-500',
    Sunday: 'from-purple-500 to-pink-500'
  };

  const getMealIcon = (mealType) => {
    const icons = {
      breakfast: '🌅',
      lunch: '☀️',
      dinner: '🌙',
      snack: '🍎'
    };
    return icons[mealType] || '🍽️';
  };

  const getMealLabel = (mealType) => {
    const labels = {
      breakfast: language === 'fr' ? 'Petit-déjeuner' : 'Breakfast',
      lunch: language === 'fr' ? 'Déjeuner' : 'Lunch',
      dinner: language === 'fr' ? 'Dîner' : 'Dinner',
      snack: language === 'fr' ? 'Collation' : 'Snack'
    };
    return labels[mealType] || mealType;
  };

  const getTotalDailyCalories = (dayMeals) => {
    return Object.values(dayMeals).reduce((total, meal) => total + meal.calories, 0);
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDark ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
             : 'bg-gradient-to-br from-gray-50 via-white to-green-50'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className={`flex items-center px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
              isDark ? 'text-gray-400 hover:text-white hover:bg-gray-800' 
                     : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {language === 'fr' ? 'Retour' : 'Back'}
          </button>

          <h1 className="text-4xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            {language === 'fr' ? 'Votre Programme Complet ELIO' : 'Your Complete ELIO Programme'}
          </h1>

          <button 
            onClick={onContinue}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg"
          >
            {language === 'fr' ? 'Continuer' : 'Continue'}
          </button>
        </div>

        {/* Profile Summary */}
        <div className={`rounded-3xl p-6 mb-8 shadow-xl backdrop-blur-sm ${
          isDark ? 'bg-gradient-to-r from-gray-800/90 to-gray-700/90 border border-gray-700/50' 
                 : 'bg-gradient-to-r from-white/90 to-gray-50/90 border border-gray-200/50'
        }`}>
          <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {language === 'fr' ? 'Votre Profil' : 'Your Profile'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
            <div>
              <span className={`font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {language === 'fr' ? 'Objectif:' : 'Goal:'}
              </span>
              <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {userProfile?.goal || 'muscle-gain'}
              </div>
            </div>
            <div>
              <span className={`font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {language === 'fr' ? 'Régime:' : 'Diet:'}
              </span>
              <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>vegan</div>
            </div>
            <div>
              <span className={`font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {language === 'fr' ? 'Âge:' : 'Age:'}
              </span>
              <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>34 years</div>
            </div>
            <div>
              <span className={`font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {language === 'fr' ? 'Poids:' : 'Weight:'}
              </span>
              <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>67 kg</div>
            </div>
            <div>
              <span className={`font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {language === 'fr' ? 'Taille:' : 'Height:'}
              </span>
              <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>179 cm</div>
            </div>
            <div>
              <span className={`font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {language === 'fr' ? 'Durée:' : 'Duration:'}
              </span>
              <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>1-month</div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className={`flex rounded-2xl p-2 ${
            isDark ? 'bg-gray-800/50 border border-gray-700' : 'bg-white/80 border border-gray-200'
          } shadow-lg`}>
            <button
              onClick={() => setSelectedTab('nutrition')}
              className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 ${
                selectedTab === 'nutrition'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                  : isDark 
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {language === 'fr' ? 'Plan Nutritionnel' : 'Nutrition Plan'}
            </button>
            <button
              onClick={() => setSelectedTab('exercise')}
              className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 ${
                selectedTab === 'exercise'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg'
                  : isDark 
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {language === 'fr' ? 'Plan d\'Exercice' : 'Exercise Plan'}
            </button>
          </div>
        </div>

        {/* Nutrition Plan Content */}
        {selectedTab === 'nutrition' && (
          <div className={`rounded-3xl p-8 shadow-2xl backdrop-blur-sm ${
            isDark ? 'bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-700/50' 
                   : 'bg-gradient-to-br from-white/90 to-gray-50/90 border border-gray-200/50'
          }`}>
            <div className="text-center mb-8">
              <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {language === 'fr' ? 'Plan Nutritionnel 7 Jours' : '7-Day Nutrition Plan'}
              </h2>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {language === 'fr' 
                  ? 'Type de régime: végan | Cliquez sur n\'importe quel repas pour des idées de recettes!' 
                  : 'Diet Type: vegan | Click on any meal for recipe ideas!'}
              </p>
            </div>

            <div className="space-y-6">
              {Object.entries(weeklyMealPlan).map(([day, meals]) => (
                <div
                  key={day}
                  className={`rounded-2xl p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl ${
                    isDark ? 'bg-gray-700/40 border border-gray-600/30' 
                           : 'bg-white/70 border border-gray-200/50'
                  }`}
                >
                  {/* Day Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className={`px-4 py-2 rounded-xl font-bold text-white bg-gradient-to-r ${dayColors[day]} shadow-lg`}>
                        {language === 'fr' ? 
                          { Monday: 'Lundi', Tuesday: 'Mardi', Wednesday: 'Mercredi', Thursday: 'Jeudi', Friday: 'Vendredi', Saturday: 'Samedi', Sunday: 'Dimanche' }[day] || day
                          : day
                        }
                      </div>
                      <div className={`text-lg font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                        {getTotalDailyCalories(meals)} cal
                      </div>
                    </div>
                  </div>

                  {/* Meal Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Object.entries(meals).map(([mealType, meal]) => (
                      <div
                        key={mealType}
                        className={`p-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                          isDark ? 'bg-gray-600/50 hover:bg-gray-600/70' 
                                 : 'bg-gray-50/80 hover:bg-white/90'
                        }`}
                      >
                        <div className="text-center">
                          <div className="text-2xl mb-2">{getMealIcon(mealType)}</div>
                          <h4 className={`font-bold text-sm uppercase tracking-wide mb-2 ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            {getMealLabel(mealType)}
                          </h4>
                          <div className={`font-bold text-lg mb-2 ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>
                            {meal.name}
                          </div>
                          <div className={`text-sm font-semibold mb-2 ${
                            isDark ? 'text-green-400' : 'text-green-600'
                          }`}>
                            {meal.calories} cal
                          </div>
                          <p className={`text-xs leading-relaxed ${
                            isDark ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            {meal.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Exercise Plan Placeholder */}
        {selectedTab === 'exercise' && (
          <div className={`rounded-3xl p-8 shadow-2xl backdrop-blur-sm text-center ${
            isDark ? 'bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-700/50' 
                   : 'bg-gradient-to-br from-white/90 to-gray-50/90 border border-gray-200/50'
          }`}>
            <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'fr' ? 'Plan d\'Exercice' : 'Exercise Plan'}
            </h2>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              {language === 'fr' 
                ? 'Votre plan d\'exercice personnalisé sera affiché ici.' 
                : 'Your personalized exercise plan will be displayed here.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeeklyNutritionPlan;
import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

const NutritionPlan = ({ userProfile, onBack, onNext }) => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [currentDay, setCurrentDay] = useState(1);
  const [meals, setMeals] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sample meal database
  const mealDatabase = {
    vegetarian: {
      'muscle-gain': {
        breakfast: [
          { name: 'Greek Yogurt Parfait', calories: 480, protein: 28, carbs: 45, fat: 18, description: 'Greek yogurt with granola, berries, and honey' },
          { name: 'Protein Pancakes', calories: 520, protein: 32, carbs: 48, fat: 20, description: 'Cottage cheese pancakes with maple syrup' }
        ],
        lunch: [
          { name: 'Chickpea Salad Bowl', calories: 560, protein: 26, carbs: 68, fat: 18, description: 'Chickpeas with feta, vegetables, and olive oil' },
          { name: 'Egg & Quinoa Bowl', calories: 480, protein: 24, carbs: 52, fat: 18, description: 'Poached eggs over quinoa with avocado' }
        ],
        snack: [
          { name: 'Protein Yogurt', calories: 220, protein: 20, carbs: 18, fat: 8, description: 'Greek yogurt with protein powder and nuts' },
          { name: 'Cheese & Crackers', calories: 280, protein: 12, carbs: 24, fat: 16, description: 'Whole grain crackers with cottage cheese' }
        ],
        dinner: [
          { name: 'Vegetarian Lasagna', calories: 520, protein: 28, carbs: 48, fat: 24, description: 'Layers of pasta, ricotta, and vegetables' },
          { name: 'Bean & Rice Bowl', calories: 480, protein: 22, carbs: 68, fat: 12, description: 'Black beans and rice with cheese and salsa' }
        ]
      }
    }
  };

  const generateMeals = (dietType, goal, day) => {
    const mealTypes = ['breakfast', 'lunch', 'snack', 'dinner'];
    const dayMeals = [];
    const dietMeals = mealDatabase['vegetarian']['muscle-gain'];

    mealTypes.forEach(mealType => {
      const mealOptions = dietMeals[mealType];
      const selectedMeal = mealOptions[(day - 1) % mealOptions.length];
      dayMeals.push({
        type: mealType,
        ...selectedMeal
      });
    });

    return dayMeals;
  };

  const generateExercises = (goal, fitnessLevel, day, activityPreferences = {}) => {
    let exercises = [
      { name: '25 min Walking', type: 'Cardio', duration: '25 min', difficulty: 'Easy' }
    ];

    // Add meditation if selected
    if (activityPreferences.meditation) {
      exercises.push({ 
        name: 'Mindfulness Meditation', 
        type: 'Mindfulness', 
        duration: '15 min', 
        difficulty: 'Easy',
        link: 'https://www.google.com/search?q=guided+meditation+15+minutes'
      });
    }

    // Add yoga if selected
    if (activityPreferences.yoga) {
      exercises.push({ 
        name: 'Gentle Yoga Flow', 
        type: 'Flexibility', 
        duration: '20 min', 
        difficulty: 'Easy' 
      });
    }

    // Add muscle training if selected
    if (activityPreferences.muscleTraining) {
      exercises.push({ 
        name: 'Light Resistance Band', 
        type: 'Strength', 
        reps: '3 sets x 15 reps', 
        difficulty: 'Easy' 
      });
    }

    // Always add stretches
    exercises.push({ 
      name: 'Gentle Stretches', 
      type: 'Flexibility', 
      duration: '10 min', 
      difficulty: 'Easy' 
    });

    return exercises;
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const generatedMeals = generateMeals(
        userProfile?.dietType || 'vegetarian',
        userProfile?.goal || 'muscle-gain',
        currentDay
      );
      const generatedExercises = generateExercises(
        userProfile?.goal || 'maintain',
        userProfile?.fitnessLevel || 'beginner',
        currentDay,
        userProfile?.activityPreference || {}
      );
      setMeals(generatedMeals);
      setExercises(generatedExercises);
      setLoading(false);
    }, 500);
  }, [currentDay, userProfile]);

  const getMealTypeLabel = (type) => {
    const labels = {
      breakfast: language === 'fr' ? 'Petit-déjeuner' : 'Breakfast',
      lunch: language === 'fr' ? 'Déjeuner' : 'Lunch', 
      snack: language === 'fr' ? 'Collation' : 'Snack',
      dinner: language === 'fr' ? 'Dîner' : 'Dinner'
    };
    return labels[type] || type;
  };

  const getMealIcon = (type) => {
    const icons = {
      breakfast: '🌅',
      lunch: '☀️',
      snack: '🍎',
      dinner: '🌙'
    };
    return icons[type] || '🍽️';
  };

  const getTotalCalories = () => {
    return meals.reduce((total, meal) => total + meal.calories, 0);
  };

  const currentDate = new Date().toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Get day of week for styling
  const dayOfWeek = new Date().getDay();
  const dayColors = [
    'from-purple-500 to-pink-500', // Sunday
    'from-blue-500 to-cyan-500',   // Monday
    'from-green-500 to-emerald-500', // Tuesday
    'from-yellow-500 to-orange-500', // Wednesday
    'from-red-500 to-rose-500',    // Thursday
    'from-indigo-500 to-purple-500', // Friday
    'from-teal-500 to-green-500'   // Saturday
  ];
  
  const currentDayColor = dayColors[dayOfWeek];

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDark ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
             : 'bg-gradient-to-br from-gray-50 via-white to-green-50'
    }`}>
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Elegant Header */}
        <div className="text-center mb-16">
          {/* Back Button */}
          <div className="flex justify-start mb-8">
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
          </div>

          <h1 className="text-5xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            ELIO
          </h1>
          <h2 className={`text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {language === 'fr' ? 'Votre Programme Complet' : 'Your Complete Program'}
          </h2>
          <p className={`text-lg font-medium max-w-2xl mx-auto leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            {language === 'fr' 
              ? 'Un plan personnalisé conçu avec soin pour vos objectifs de bien-être' 
              : 'A thoughtfully designed personalized plan for your wellness goals'}
          </p>
          
          {/* Elegant Status Indicator */}
          <div className={`inline-flex items-center px-8 py-4 rounded-2xl mt-8 backdrop-blur-sm shadow-xl ${
            isDark ? 'bg-gray-800/30 border border-gray-700/50' 
                   : 'bg-white/70 border border-gray-200/50'
          }`}>
            <div className="w-3 h-3 bg-green-500 rounded-full mr-4 animate-pulse shadow-lg shadow-green-500/50"></div>
            <span className={`text-sm font-semibold tracking-wide ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              {language === 'fr' ? 'Programme actif' : 'Program Active'}
            </span>
          </div>

          {/* Refined Day Navigation */}
          <div className="flex items-center justify-center space-x-6 mt-8">
            <button 
              onClick={() => setCurrentDay(Math.max(1, currentDay - 1))}
              className={`p-3 rounded-full transition-all duration-300 shadow-lg ${
                currentDay === 1 
                  ? 'opacity-40 cursor-not-allowed bg-gray-200 dark:bg-gray-700' 
                  : isDark ? 'hover:bg-gray-700 bg-gray-800 text-gray-300 hover:text-white hover:scale-110' 
                           : 'hover:bg-gray-100 bg-white text-gray-600 hover:text-gray-900 hover:scale-110'
              }`}
              disabled={currentDay === 1}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className={`px-8 py-3 rounded-2xl font-bold text-lg shadow-lg backdrop-blur-sm ${
              isDark ? 'bg-gray-800/50 text-white border border-gray-600' 
                     : 'bg-white/90 text-gray-900 border border-gray-200'
            }`}>
              {language === 'fr' ? `Jour ${currentDay}` : `Day ${currentDay}`}
            </div>
            
            <button 
              onClick={() => setCurrentDay(currentDay + 1)}
              className={`p-3 rounded-full transition-all duration-300 shadow-lg hover:scale-110 ${
                isDark ? 'hover:bg-gray-700 bg-gray-800 text-gray-300 hover:text-white' 
                       : 'hover:bg-gray-100 bg-white text-gray-600 hover:text-gray-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Daily Meal Plan - Enhanced Premium Section */}
        <div className={`relative rounded-3xl p-10 mb-12 shadow-2xl backdrop-blur-sm transition-all duration-500 overflow-hidden ${
          isDark ? 'bg-gradient-to-br from-gray-800/90 via-gray-800/80 to-gray-900/90 border border-gray-700/50' 
                 : 'bg-gradient-to-br from-white/90 via-white/80 to-gray-50/90 border border-gray-200/50'
        }`}>
          {/* Elegant top accent */}
          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${currentDayColor}`}></div>
          
          {/* Elegant Daily Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 gap-6">
            <div>
              <h2 className={`text-4xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {language === 'fr' ? 'Plan Quotidien' : 'Daily Plan'}
              </h2>
              <div className={`inline-block px-6 py-2 rounded-2xl font-semibold text-white bg-gradient-to-r ${currentDayColor} shadow-lg mb-4`}>
                {currentDate}
              </div>
              <div className={`h-1 w-32 mt-2 bg-gradient-to-r ${currentDayColor} rounded-full shadow-sm`} />
            </div>

            {/* Premium Calorie Counter */}
            <div className={`px-8 py-6 rounded-2xl backdrop-blur-sm shadow-xl border ${
              isDark ? 'bg-gradient-to-br from-gray-700/50 to-gray-800/50 border-gray-600/50 text-gray-100' 
                     : 'bg-gradient-to-br from-white/80 to-gray-50/80 border-gray-200/50 text-gray-900'
            }`}>
              <div className="text-center">
                <div className="text-3xl font-black text-green-600 mb-2">{getTotalCalories()}</div>
                <div className={`text-sm font-bold uppercase tracking-wider ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {language === 'fr' ? 'Calories Totales' : 'Total Calories'}
                </div>
              </div>
            </div>
          </div>

          {/* Luxurious Meal Cards */}
          {loading ? (
            <div className="text-center py-16">
              <div className={`animate-spin rounded-full h-16 w-16 border-4 mx-auto ${
                isDark ? 'border-gray-600 border-t-green-400' : 'border-gray-200 border-t-green-600'
              }`}></div>
              <p className={`mt-8 text-lg font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {language === 'fr' ? 'Génération de vos repas personnalisés...' : 'Generating your personalized meals...'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {meals.map((meal, index) => (
                <div key={meal.type} className={`p-8 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group ${
                  isDark ? 'bg-gradient-to-br from-gray-700/40 to-gray-800/60 border border-gray-600/30 hover:border-green-500/50' 
                         : 'bg-gradient-to-br from-white/70 to-gray-50/90 border border-gray-200/50 hover:border-green-400/60'
                }`}>
                  <div className="text-center">
                    <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">{getMealIcon(meal.type)}</div>
                    <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {getMealTypeLabel(meal.type)}
                    </h3>
                    <div className="inline-block px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/40 dark:to-emerald-900/40 text-green-700 dark:text-green-300 mb-4 shadow-lg">
                      {meal.calories} cal
                    </div>
                    <h4 className={`font-bold text-lg mb-4 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>{meal.name}</h4>
                    <div className="flex justify-between text-sm font-semibold mb-4 px-2">
                      <span className="text-green-600 dark:text-green-400">P: {meal.protein}g</span>
                      <span className="text-blue-600 dark:text-blue-400">C: {meal.carbs}g</span>
                      <span className="text-amber-600 dark:text-amber-400">F: {meal.fat}g</span>
                    </div>
                    <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      {meal.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Exercise Recommendations - Enhanced Premium Section */}
        {!loading && exercises.length > 0 && (
          <div className={`relative rounded-3xl p-10 mb-12 shadow-2xl backdrop-blur-sm transition-all duration-500 overflow-hidden ${
            isDark ? 'bg-gradient-to-br from-gray-800/90 via-gray-800/80 to-gray-900/90 border border-gray-700/50' 
                   : 'bg-gradient-to-br from-white/90 via-white/80 to-gray-50/90 border border-gray-200/50'
          }`}>
            {/* Elegant top accent */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${currentDayColor}`}></div>
            
            <div className="text-center mb-12">
              <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {language === 'fr' ? 'Activités Recommandées' : 'Recommended Activities'}
              </h2>
              <p className={`text-lg font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {language === 'fr' ? 'Personnalisé selon vos préférences' : 'Tailored to your preferences'}
              </p>
              <div className={`h-1 w-32 mx-auto mt-4 bg-gradient-to-r ${currentDayColor} rounded-full`} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {exercises.map((exercise, index) => (
                <div key={index} className={`p-8 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group ${
                  isDark ? 'bg-gradient-to-br from-gray-700/40 to-gray-800/60 border border-gray-600/30 hover:border-blue-500/50' 
                         : 'bg-gradient-to-br from-white/70 to-gray-50/90 border border-gray-200/50 hover:border-blue-400/60'
                }`}>
                  <div className="text-center">
                    <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                      {exercise.type === 'Cardio' ? '🏃‍♂️' :
                       exercise.type === 'Strength' ? '💪' :
                       exercise.type === 'Flexibility' ? '🧘‍♀️' :
                       exercise.type === 'Mindfulness' ? '🧘‍♂️' :
                       '🏃‍♀️'}
                    </div>
                    
                    <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {exercise.name}
                    </h3>
                    <p className={`text-sm font-semibold mb-4 uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {exercise.type}
                    </p>
                    
                    <div className={`inline-block px-6 py-3 rounded-full text-sm font-bold mb-6 shadow-lg ${
                      exercise.difficulty === 'Easy' ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' :
                      exercise.difficulty === 'Medium' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' :
                      'bg-gradient-to-r from-red-500 to-pink-600 text-white'
                    }`}>
                      {exercise.duration || exercise.reps}
                    </div>
                    
                    {exercise.link && (
                      <div className="mt-6">
                        <a 
                          href={exercise.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                          <span className="mr-2 text-lg">🔗</span>
                          {language === 'fr' ? 'Commencer' : 'Start Now'}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Premium Action Button */}
        <div className="text-center">
          <button 
            onClick={onNext}
            className={`group relative px-16 py-5 bg-gradient-to-r from-green-500 via-emerald-600 to-green-600 hover:from-green-600 hover:via-emerald-700 hover:to-green-700 text-white rounded-3xl font-bold text-xl transition-all duration-500 shadow-2xl hover:shadow-green-500/25 transform hover:-translate-y-2 hover:scale-105 backdrop-blur-sm border border-green-400/20 ${
              isDark ? 'shadow-green-500/20' : 'shadow-green-600/30'
            }`}
          >
            <span className="relative z-10 flex items-center justify-center">
              <span className="mr-3 text-2xl group-hover:rotate-12 transition-transform duration-300">✨</span>
              {language === 'fr' ? 'Générer Mon Programme Complet' : 'Generate My Complete Program'}
              <span className="ml-3 text-2xl group-hover:-rotate-12 transition-transform duration-300">🚀</span>
            </span>
            
            {/* Luxurious button overlay effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Elegant glow effect */}
            <div className="absolute inset-0 rounded-3xl blur-xl bg-gradient-to-r from-green-400 to-emerald-500 opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10"></div>
          </button>
          
          <p className={`mt-6 text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {language === 'fr' ? 'Votre programme personnalisé sera créé instantanément' : 'Your personalized program will be created instantly'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NutritionPlan;
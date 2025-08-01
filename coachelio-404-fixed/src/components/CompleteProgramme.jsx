import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const CompleteProgramme = ({ userProfile, onBack, onNext }) => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('nutrition');
  const [nutritionPlan, setNutritionPlan] = useState(null);
  const [exercisePlan, setExercisePlan] = useState(null);

  // Harmonious day colors with cohesive palette
  const dayColors = {
    monday: isDark 
      ? 'bg-gradient-to-br from-blue-900/20 to-indigo-900/30 border-blue-700/50' 
      : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200',
    tuesday: isDark 
      ? 'bg-gradient-to-br from-emerald-900/20 to-teal-900/30 border-emerald-700/50' 
      : 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200',
    wednesday: isDark 
      ? 'bg-gradient-to-br from-amber-900/20 to-orange-900/30 border-amber-700/50' 
      : 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200',
    thursday: isDark 
      ? 'bg-gradient-to-br from-rose-900/20 to-pink-900/30 border-rose-700/50' 
      : 'bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200',
    friday: isDark 
      ? 'bg-gradient-to-br from-purple-900/20 to-violet-900/30 border-purple-700/50' 
      : 'bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200',
    saturday: isDark 
      ? 'bg-gradient-to-br from-cyan-900/20 to-sky-900/30 border-cyan-700/50' 
      : 'bg-gradient-to-br from-cyan-50 to-sky-50 border-cyan-200',
    sunday: isDark 
      ? 'bg-gradient-to-br from-fuchsia-900/20 to-pink-900/30 border-fuchsia-700/50' 
      : 'bg-gradient-to-br from-fuchsia-50 to-pink-50 border-fuchsia-200'
  };

  const dayHeaderColors = {
    monday: 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg',
    tuesday: 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg',
    wednesday: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg',
    thursday: 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg',
    friday: 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-lg',
    saturday: 'bg-gradient-to-r from-cyan-500 to-sky-600 text-white shadow-lg',
    sunday: 'bg-gradient-to-r from-fuchsia-500 to-pink-600 text-white shadow-lg'
  };

  const dayLabels = {
    monday: 'Lundi',
    tuesday: 'Mardi', 
    wednesday: 'Mercredi',
    thursday: 'Jeudi',
    friday: 'Vendredi',
    saturday: 'Samedi',
    sunday: 'Dimanche'
  };

  useEffect(() => {
    generateNutritionPlan();
    generateExercisePlan();
  }, []);

  const generateNutritionPlan = () => {
    const { dietType, diet, goal, activityLevel, weight, age, level } = userProfile;
    
    // Use the correct property names from the actual userProfile object
    const selectedDiet = dietType || diet || 'standard';
    const fitnessLevel = level || 'beginner';

    const mealDatabase = {
      vegan: {
        breakfast: ['Chia seed pudding with berries', 'Oatmeal with banana and nuts', 'Smoothie bowl', 'Avocado toast', 'Quinoa breakfast bowl', 'Vegan pancakes', 'Overnight oats', 'Green smoothie', 'Acai bowl', 'Tofu scramble', 'Vegan yogurt parfait', 'Fruit and nut bowl', 'Coconut porridge', 'Vegan breakfast burrito', 'Plant-based protein smoothie', 'Muesli with plant milk', 'Vegan French toast', 'Breakfast quinoa', 'Plant-based cereal', 'Vegan muffins', 'Granola bowl', 'Green juice blend', 'Vegan overnight pudding', 'Plant protein pancakes', 'Vegan breakfast wrap', 'Coconut yogurt bowl', 'Vegan granola bar', 'Plant-based breakfast bowl', 'Vegan smoothie pack', 'Breakfast chia bowl', 'Vegan protein shake'],
        lunch: ['Buddha bowl', 'Quinoa salad', 'Lentil soup', 'Chickpea curry', 'Veggie wrap', 'Black bean tacos', 'Hummus and veggie sandwich', 'Tempeh stir-fry', 'Vegan pasta', 'Stuffed bell peppers', 'Vegan sushi bowl', 'Mediterranean salad', 'Coconut curry', 'Vegan burrito bowl', 'Falafel plate', 'Veggie burger', 'Tofu salad', 'Vegan ramen', 'Stuffed avocado', 'Plant-based protein bowl', 'Vegan pizza', 'Chickpea salad sandwich', 'Veggie spring rolls', 'Vegan poke bowl', 'Lentil curry', 'Quinoa stuffed tomatoes', 'Vegan wrap', 'Plant-based stir-fry', 'Vegan soup', 'Veggie grain bowl', 'Vegan sandwich'],
        dinner: ['Roasted vegetable quinoa', 'Lentil bolognese', 'Stuffed eggplant', 'Vegan chili', 'Coconut curry with rice', 'Veggie stir-fry', 'Vegan lasagna', 'Buddha bowl dinner', 'Stuffed portobello mushrooms', 'Vegan pad thai', 'Chickpea tikka masala', 'Roasted veggie bowl', 'Vegan shepherd\'s pie', 'Stuffed zucchini boats', 'Plant-based curry', 'Vegan risotto', 'Grilled veggie platter', 'Vegan enchiladas', 'Stuffed sweet potatoes', 'Plant-based pasta', 'Vegan stew', 'Roasted cauliflower bowl', 'Vegan curry bowl', 'Stuffed bell peppers', 'Plant-based chili', 'Vegan stir-fry noodles', 'Roasted vegetable medley', 'Vegan casserole', 'Plant-based bowl', 'Vegan curry dinner', 'Stuffed acorn squash'],
        snacks: ['Mixed nuts', 'Fresh fruit', 'Vegetable sticks with hummus', 'Vegan energy balls', 'Coconut chips', 'Trail mix', 'Dates and nuts', 'Vegan protein bar', 'Apple slices with almond butter', 'Roasted chickpeas', 'Vegan smoothie', 'Dried fruits', 'Nut butter crackers', 'Vegan granola', 'Fruit salad', 'Veggie chips', 'Plant-based yogurt', 'Vegan cookies', 'Chia pudding', 'Coconut bites', 'Vegan muffin', 'Fruit and nut mix', 'Plant-based shake', 'Vegan chocolate', 'Nut clusters', 'Dried fruit mix', 'Vegan protein bites', 'Coconut water', 'Plant-based snack bar', 'Vegan crackers', 'Fruit smoothie']
      },
      vegetarian: {
        breakfast: ['Vegetarian omelet', 'Greek yogurt with honey', 'Cottage cheese pancakes', 'Egg and avocado toast', 'Cheese and spinach scramble', 'Yogurt parfait', 'Egg sandwich', 'Cheese omelet', 'Greek yogurt bowl', 'Egg and cheese wrap', 'Vegetarian breakfast burrito', 'Cottage cheese bowl', 'Egg muffin cups', 'Cheese and herb scramble', 'Yogurt smoothie', 'Egg salad toast', 'Vegetarian French toast', 'Cheese pancakes', 'Egg and veggie scramble', 'Greek yogurt parfait', 'Cottage cheese pancakes', 'Egg and cheese sandwich', 'Vegetarian breakfast bowl', 'Cheese and spinach omelet', 'Yogurt and granola', 'Egg Benedict', 'Vegetarian breakfast wrap', 'Cheese omelet', 'Egg and avocado bowl', 'Greek yogurt smoothie', 'Cottage cheese with fruit'],
        lunch: ['Caprese salad', 'Vegetarian pizza', 'Cheese quesadilla', 'Egg salad sandwich', 'Greek salad', 'Vegetarian pasta', 'Cheese and veggie wrap', 'Spinach and feta salad', 'Vegetarian burger', 'Cheese omelet', 'Egg and cheese sandwich', 'Vegetarian soup', 'Cheese and tomato sandwich', 'Greek wrap', 'Vegetarian stir-fry', 'Cheese salad', 'Egg curry', 'Vegetarian tacos', 'Cheese and veggie pizza', 'Spinach salad', 'Vegetarian bowl', 'Cheese quesadilla', 'Egg fried rice', 'Vegetarian sandwich', 'Cheese and herb wrap', 'Greek bowl', 'Vegetarian curry', 'Cheese salad wrap', 'Egg and veggie bowl', 'Vegetarian pasta salad', 'Cheese and spinach wrap'],
        dinner: ['Vegetarian lasagna', 'Stuffed bell peppers with cheese', 'Eggplant parmesan', 'Vegetarian curry', 'Cheese and spinach stuffed shells', 'Vegetarian stir-fry', 'Caprese stuffed chicken', 'Vegetarian enchiladas', 'Cheese and veggie casserole', 'Spinach and ricotta cannelloni', 'Vegetarian pizza', 'Stuffed zucchini with cheese', 'Vegetarian pasta primavera', 'Cheese and herb crusted salmon', 'Vegetarian shepherd\'s pie', 'Stuffed portobello with cheese', 'Vegetarian risotto', 'Cheese and veggie gratin', 'Spinach and feta stuffed chicken', 'Vegetarian chili', 'Cheese fondue with vegetables', 'Vegetarian paella', 'Stuffed eggplant with cheese', 'Vegetarian curry bowl', 'Cheese and herb pasta', 'Spinach and cheese quiche', 'Vegetarian stew', 'Cheese and veggie bake', 'Vegetarian pad thai', 'Stuffed peppers with ricotta', 'Vegetarian Mediterranean bowl'],
        snacks: ['String cheese', 'Greek yogurt', 'Hard-boiled eggs', 'Cheese and crackers', 'Yogurt parfait', 'Cottage cheese', 'Cheese cubes', 'Egg salad', 'Greek yogurt dip', 'Cheese sticks', 'Yogurt smoothie', 'Cottage cheese with fruit', 'Cheese and apple slices', 'Egg muffin bites', 'Greek yogurt with nuts', 'Cheese and veggie wrap', 'Yogurt drink', 'Cottage cheese bowl', 'Cheese and crackers', 'Egg and cheese bites', 'Greek yogurt parfait', 'Cheese and tomato', 'Yogurt with granola', 'Cottage cheese pancakes', 'Cheese balls', 'Egg salad crackers', 'Greek yogurt smoothie', 'Cheese and fruit', 'Yogurt with honey', 'Cottage cheese with berries', 'Cheese and veggie sticks']
      },
      standard: {
        breakfast: ['Scrambled eggs with toast', 'Overnight oats', 'Breakfast sandwich', 'Protein smoothie', 'Eggs benedict', 'Cereal with milk', 'Bagel with cream cheese', 'Bacon and eggs', 'Pancakes with syrup', 'French toast', 'Breakfast burrito', 'Omelette with ham', 'Yogurt with granola', 'Breakfast wrap', 'Sausage and eggs', 'Avocado toast with egg', 'English muffin', 'Breakfast bowl', 'Egg and cheese sandwich', 'Morning smoothie', 'Breakfast pizza', 'Egg salad toast', 'Protein pancakes', 'Breakfast quesadilla', 'Hash browns with eggs', 'Breakfast casserole', 'Egg and bacon wrap', 'Morning parfait', 'Breakfast muffin', 'Steak and eggs', 'Continental breakfast'],
        lunch: ['Grilled chicken salad', 'Turkey sandwich', 'Salmon bowl', 'Beef stir-fry', 'Chicken wrap', 'Fish and chips', 'Pasta with meat sauce', 'Chicken Caesar salad', 'Tuna sandwich', 'Pork chops', 'Chicken soup', 'Beef burger', 'Fish tacos', 'Chicken quesadilla', 'Meat and cheese sandwich', 'Chicken curry', 'Steak salad', 'Turkey wrap', 'Salmon salad', 'Beef noodles', 'Chicken panini', 'Fish sandwich', 'Meat pizza', 'Chicken bowl', 'Pork sandwich', 'Beef curry', 'Chicken and rice', 'Fish soup', 'Turkey salad', 'Meat and veggie wrap', 'Chicken pasta'],
        dinner: ['Baked salmon with vegetables', 'Chicken breast with rice', 'Lean beef with quinoa', 'Fish tacos', 'Pork tenderloin', 'Grilled steak', 'Chicken curry', 'Beef stew', 'Salmon teriyaki', 'Chicken stir-fry', 'Pork chops with potatoes', 'Fish and vegetables', 'Beef roast', 'Chicken parmesan', 'Salmon pasta', 'Steak with salad', 'Chicken and vegetables', 'Pork ribs', 'Fish curry', 'Beef and broccoli', 'Chicken casserole', 'Salmon with rice', 'Steak fajitas', 'Chicken and quinoa', 'Pork stir-fry', 'Fish with potatoes', 'Beef pasta', 'Chicken and sweet potato', 'Salmon burgers', 'Steak and vegetables', 'Chicken and rice bowl'],
        snacks: ['Protein bar', 'Apple with peanut butter', 'Greek yogurt', 'Almonds', 'Cheese stick', 'Hard-boiled egg', 'Mixed berries', 'Turkey jerky', 'Tuna snack', 'Chicken strips', 'Beef jerky', 'Protein shake', 'Nuts and seeds', 'Yogurt parfait', 'Cheese and crackers', 'Fruit and nuts', 'Protein balls', 'Fish crackers', 'Meat and cheese', 'Protein smoothie', 'Trail mix', 'Egg salad', 'Chicken salad', 'Protein muffin', 'Beef sticks', 'Fish snacks', 'Meat wraps', 'Protein bars', 'Yogurt drink', 'Nut butter', 'Energy bites']
      },
      keto: {
        breakfast: ['Keto omelet', 'Avocado and eggs', 'Bacon and eggs', 'Keto smoothie', 'Bulletproof coffee', 'Keto pancakes', 'Egg salad', 'Keto breakfast bowl', 'Cheese omelet', 'Avocado bowl', 'Keto muffin', 'Egg and cheese wrap', 'Keto granola', 'Low-carb breakfast', 'Egg and avocado', 'Keto bread with butter', 'Cheese and egg scramble', 'Keto coffee', 'Egg and bacon bowl', 'Low-carb smoothie', 'Keto breakfast sandwich', 'Egg and cheese salad', 'Avocado and bacon', 'Keto parfait', 'Egg and spinach', 'Low-carb pancakes', 'Keto breakfast wrap', 'Egg and sausage', 'Cheese and avocado', 'Keto breakfast pizza', 'Egg and veggie scramble'],
        lunch: ['Caesar salad with chicken', 'Keto burger bowl', 'Zucchini noodles', 'Tuna salad', 'Cauliflower rice bowl', 'Keto wrap', 'Salmon salad', 'Keto pizza', 'Chicken and avocado', 'Low-carb soup', 'Keto sandwich', 'Cheese and meat plate', 'Keto stir-fry', 'Egg salad bowl', 'Avocado chicken salad', 'Keto curry', 'Low-carb pasta', 'Keto bowl', 'Chicken Caesar wrap', 'Salmon and vegetables', 'Keto quesadilla', 'Cheese and veggie salad', 'Low-carb burger', 'Keto chicken salad', 'Tuna and avocado', 'Keto soup', 'Chicken and cheese', 'Low-carb tacos', 'Keto fish bowl', 'Cheese and egg salad', 'Keto meat wrap'],
        dinner: ['Grilled steak with asparagus', 'Keto chicken thighs', 'Salmon with broccoli', 'Pork chops', 'Lamb with vegetables', 'Keto pizza', 'Beef bourguignon', 'Keto lasagna', 'Chicken and vegetables', 'Steak with salad', 'Pork and cabbage', 'Fish with asparagus', 'Beef and broccoli', 'Keto curry', 'Chicken stir-fry', 'Salmon and spinach', 'Pork tenderloin', 'Keto casserole', 'Steak and mushrooms', 'Chicken and cauliflower', 'Fish and vegetables', 'Beef stew', 'Keto shepherd\'s pie', 'Pork ribs', 'Chicken and zucchini', 'Salmon teriyaki', 'Steak fajitas', 'Keto meatballs', 'Chicken curry', 'Fish curry', 'Beef and vegetables'],
        snacks: ['Cheese cubes', 'Macadamia nuts', 'Olives', 'Avocado', 'Pork rinds', 'Fat bombs', 'Keto cookies', 'Beef jerky', 'Cheese crisps', 'Keto bars', 'Nuts and seeds', 'Keto crackers', 'Egg snacks', 'Cheese sticks', 'Keto muffins', 'Avocado chips', 'Low-carb nuts', 'Keto chocolate', 'Cheese and olives', 'Keto smoothie', 'Fat snacks', 'Keto granola', 'Cheese balls', 'Low-carb cookies', 'Keto energy balls', 'Nut butter', 'Keto trail mix', 'Cheese and meat', 'Keto protein bar', 'Low-carb chips', 'Keto desserts']
      }
    };

    const selectedMeals = mealDatabase[selectedDiet] || mealDatabase.standard;
    
    // Generate 7 days of meals (weekly plan)
    const weeklyMeals = {};
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    
    days.forEach(day => {
      weeklyMeals[day] = {
        breakfast: selectedMeals.breakfast[Math.floor(Math.random() * selectedMeals.breakfast.length)],
        lunch: selectedMeals.lunch[Math.floor(Math.random() * selectedMeals.lunch.length)],
        dinner: selectedMeals.dinner[Math.floor(Math.random() * selectedMeals.dinner.length)],
        snack: selectedMeals.snacks[Math.floor(Math.random() * selectedMeals.snacks.length)]
      };
    });
    
    const plan = {
      diet: selectedDiet,
      weeklyMeals,
      dailyCalories: 2000, // This would be calculated based on user profile
      macros: { protein: '25%', carbs: '45%', fats: '30%' }
    };

    setNutritionPlan(plan);
  };

  const handleMealClick = (mealName) => {
    // Create a more specific search query for better results
    const searchQuery = `${mealName} recipe healthy cooking`;
    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
    
    // Open in new tab
    window.open(googleSearchUrl, '_blank');
  };

  const handleExerciseClick = (exerciseName) => {
    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(exerciseName + ' exercise tutorial')}`;
    window.open(googleSearchUrl, '_blank');
  };

  const generateExercisePlan = () => {
    const { goal, activityLevel, level, fitnessLevel } = userProfile;
    
    // Use the correct property names
    const userFitnessLevel = level || fitnessLevel || 'beginner';
    
    const exerciseDatabase = {
      'weight-loss': {
        beginner: {
          cardio: ['20 min brisk walking', '15 min cycling', '10 min dancing', '15 min swimming'],
          strength: ['Bodyweight squats (3x10)', 'Push-ups (3x8)', 'Plank (3x30s)', 'Lunges (3x10)'],
          flexibility: ['10 min yoga', '5 min stretching', 'Gentle stretches']
        },
        intermediate: {
          cardio: ['30 min jogging', '25 min cycling', '20 min HIIT', '25 min swimming'],
          strength: ['Squats with weights (3x15)', 'Push-ups (3x15)', 'Plank (3x45s)', 'Deadlifts (3x12)'],
          flexibility: ['15 min yoga', '10 min stretching', 'Dynamic stretches']
        },
        advanced: {
          cardio: ['45 min running', '35 min HIIT', '30 min swimming', '40 min cycling'],
          strength: ['Heavy squats (4x8)', 'Advanced push-ups (4x12)', 'Plank (3x60s)', 'Complex lifts'],
          flexibility: ['20 min yoga', '15 min deep stretching', 'Advanced poses']
        }
      },
      gain_muscle: {
        beginner: {
          cardio: ['15 min light cardio', '10 min walking', '20 min cycling'],
          strength: ['Basic squats (3x12)', 'Modified push-ups', 'Bodyweight exercises'],
          flexibility: ['Basic stretching', '10 min yoga']
        },
        intermediate: {
          cardio: ['20 min moderate cardio', '15 min jogging'],
          strength: ['Weight training (3-4 sets)', 'Compound movements', 'Progressive overload'],
          flexibility: ['Stretching routine', '15 min yoga']
        },
        advanced: {
          cardio: ['25 min intense cardio', 'Sport-specific training'],
          strength: ['Heavy lifting', 'Advanced techniques', 'Periodized training'],
          flexibility: ['Advanced stretching', 'Mobility work']
        }
      },
      maintain: {
        beginner: {
          cardio: ['25 min walking', '20 min light exercise'],
          strength: ['Light resistance training', 'Bodyweight exercises'],
          flexibility: ['Daily stretching', '15 min yoga']
        },
        intermediate: {
          cardio: ['30 min mixed cardio', '25 min jogging', '20 min cycling'],
          strength: ['Strength training (3-4x week)', 'Compound movements'],
          flexibility: ['Regular yoga practice', 'Mobility work']
        },
        advanced: {
          cardio: ['35 min varied cardio', 'Sport-specific training'],
          strength: ['Advanced strength training', 'Periodized programming'],
          flexibility: ['Advanced yoga', 'Sport-specific stretching']
        }
      }
    };

    const goalExercises = exerciseDatabase[goal] || exerciseDatabase.maintain;
    const levelExercises = goalExercises[userFitnessLevel] || goalExercises.beginner;

    const weeklyPlan = {
      monday: { 
        focus: 'Upper Body', 
        exercises: levelExercises.strength?.slice(0, 3) || ['Bodyweight squats (3x10)', 'Push-ups (3x8)', 'Plank (3x30s)'] 
      },
      tuesday: { 
        focus: 'Cardio', 
        exercises: levelExercises.cardio?.slice(0, 2) || ['20 min brisk walking', '15 min cycling'] 
      },
      wednesday: { 
        focus: 'Lower Body', 
        exercises: [
          ...(levelExercises.strength || []),
          'Bodyweight squats (3x15)',
          'Lunges (3x12 each leg)', 
          'Wall sit (3x45s)'
        ].slice(0, 3)
      },
      thursday: { 
        focus: 'Flexibility', 
        exercises: levelExercises.flexibility || ['10 min yoga', '5 min stretching', 'Gentle stretches'] 
      },
      friday: { 
        focus: 'Full Body', 
        exercises: [
          ...(levelExercises.strength?.slice(0, 1) || ['Push-ups (3x10)']), 
          ...(levelExercises.cardio?.slice(0, 1) || ['15 min walking']),
          ...(levelExercises.flexibility?.slice(0, 1) || ['5 min stretching'])
        ]
      },
      saturday: { 
        focus: 'Active Recovery', 
        exercises: ['Light yoga (20 min)', 'Gentle walk (15 min)', 'Stretching (10 min)'] 
      },
      sunday: { 
        focus: 'Rest', 
        exercises: ['Complete rest', 'Light stretching if desired', 'Relaxation'] 
      }
    };

    setExercisePlan(weeklyPlan);
  };

  if (!nutritionPlan || !exercisePlan) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-green-700">Generating your personalized plan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDark ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
             : 'bg-gradient-to-br from-gray-50 via-white to-green-50'
    } p-4`}>
      <div className="max-w-6xl mx-auto">
        {/* Responsive Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 sm:mb-8 space-y-4 sm:space-y-0">
          <button
            onClick={onBack}
            className={`flex items-center font-medium transition-all duration-200 px-3 py-2 rounded-xl text-sm sm:text-base ${
              isDark ? 'text-gray-400 hover:text-white hover:bg-gray-800' 
                     : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Retour</span>
          </button>
          
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent text-center px-2">
            <span className="block sm:hidden">Programme ELIO</span>
            <span className="hidden sm:block">Votre Programme Complet ELIO</span>
          </h1>
          
          <button
            onClick={onNext}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base"
          >
            <span className="hidden sm:inline">Continuer</span>
            <span className="sm:hidden">Suivant</span>
          </button>
        </div>

        {/* Enhanced Premium Profile Summary - Mobile Optimized */}
        <div className={`relative rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 mb-8 sm:mb-12 shadow-2xl backdrop-blur-sm overflow-hidden transition-all duration-500 ${
          isDark ? 'bg-gradient-to-br from-gray-800/95 via-gray-800/90 to-gray-900/95 border border-gray-700/50' 
                 : 'bg-gradient-to-br from-white/95 via-white/90 to-gray-50/95 border border-gray-200/50'
        }`}>
          {/* Elegant Minimalist Progress Bar */}
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className={`text-lg sm:text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  Votre Progression
                </h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Programme ELIO Wellness
                </p>
              </div>
              <div className="text-right">
                <div className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent`}>
                  73%
                </div>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Terminé
                </p>
              </div>
            </div>

            {/* Elegant Progress Bar */}
            <div className="relative">
              <div className={`w-full h-3 rounded-full ${
                isDark ? 'bg-gray-700/50' : 'bg-gray-200/60'
              } overflow-hidden shadow-inner`}>
                <div 
                  className="h-full bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 rounded-full transition-all duration-1000 ease-out shadow-sm"
                  style={{ width: '73%' }}
                >
                  {/* Subtle shimmer effect */}
                  <div className="h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                </div>
              </div>
              
              {/* Progress Indicator Dot */}
              <div 
                className="absolute top-0 w-3 h-3 bg-green-500 rounded-full shadow-lg border-2 border-white transform -translate-y-0 transition-all duration-1000"
                style={{ left: '73%', marginLeft: '-6px' }}
              >
                <div className="w-full h-full bg-green-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Progress Details */}
            <div className="flex justify-between items-center mt-4 text-sm">
              <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Début
              </span>
              <span className={`font-medium ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                Semaine 5 sur 8
              </span>
              <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Objectif
              </span>
            </div>
          </div>

          {/* About Section - Rich Content */}
          <div className="mt-6">
            <h3 className={`text-lg sm:text-xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              À Propos de Votre Programme
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Program Description */}
              <div className={`p-4 rounded-xl ${
                isDark ? 'bg-gray-700/30 border border-gray-600/30' : 'bg-white/60 border border-gray-200/40'
              } backdrop-blur-sm`}>
                <h4 className={`font-semibold mb-2 flex items-center ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                  <span className="mr-2">🎯</span>
                  Programme ELIO Wellness
                </h4>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Un programme complet de nutrition et fitness personnalisé, conçu pour transformer votre style de vie. 
                  ELIO combine science nutritionnelle avancée et entraînements adaptés pour des résultats durables et mesurables.
                </p>
              </div>

              {/* User Profile Summary */}
              <div className={`p-4 rounded-xl ${
                isDark ? 'bg-gray-700/30 border border-gray-600/30' : 'bg-white/60 border border-gray-200/40'
              } backdrop-blur-sm`}>
                <h4 className={`font-semibold mb-2 flex items-center ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                  <span className="mr-2">👤</span>
                  Votre Profil
                </h4>
                <div className={`text-sm space-y-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <p><span className="font-medium">Nom:</span> Marie Dubois</p>
                  <p><span className="font-medium">Objectif:</span> Perte de poids & Remise en forme</p>
                  <p><span className="font-medium">Niveau:</span> {userProfile.level || 'Débutant'}</p>
                  <p><span className="font-medium">Durée:</span> Programme 12 semaines</p>
                </div>
              </div>

              {/* Current Milestone */}
              <div className={`p-4 rounded-xl ${
                isDark ? 'bg-gray-700/30 border border-gray-600/30' : 'bg-white/60 border border-gray-200/40'
              } backdrop-blur-sm`}>
                <h4 className={`font-semibold mb-2 flex items-center ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
                  <span className="mr-2">🏆</span>
                  Étape Actuelle
                </h4>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="font-medium">Phase d'Adaptation</span><br/>
                  Vous développez de bonnes habitudes alimentaires et votre endurance s'améliore progressivement.
                </p>
              </div>

              {/* Motivational Quote */}
              <div className={`p-4 rounded-xl ${
                isDark ? 'bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-700/30' 
                       : 'bg-gradient-to-r from-green-50/80 to-emerald-50/80 border border-green-200/40'
              } backdrop-blur-sm`}>
                <h4 className={`font-semibold mb-2 flex items-center ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                  <span className="mr-2">💫</span>
                  Citation du Jour
                </h4>
                <blockquote className={`text-sm italic ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  "Le succès n'est pas final, l'échec n'est pas fatal : c'est le courage de continuer qui compte."
                  <footer className="text-xs mt-1 not-italic opacity-75">— Winston Churchill</footer>
                </blockquote>
              </div>
            </div>
          </div>

          {/* Mobile-Optimized Physical Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-4 sm:mt-6">
            {/* Age */}
            <div className={`p-3 sm:p-4 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
              isDark ? 'bg-gray-700/30 border border-gray-600/30' : 'bg-white/60 border border-gray-200/40'
            } shadow-md hover:shadow-lg`}>
              <div className="flex items-center">
                <div className="text-xl sm:text-2xl mr-2 sm:mr-3">🎂</div>
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wider ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>Âge</div>
                  <div className={`font-black text-sm sm:text-base lg:text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {userProfile.age} ans
                  </div>
                </div>
              </div>
            </div>

            {/* Weight */}
            <div className={`p-4 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
              isDark ? 'bg-gray-700/30 border border-gray-600/30' : 'bg-white/60 border border-gray-200/40'
            } shadow-md hover:shadow-lg`}>
              <div className="flex items-center">
                <div className="text-2xl mr-3">⚖️</div>
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wider ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>Poids</div>
                  <div className={`font-black text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {userProfile.weight} kg
                  </div>
                </div>
              </div>
            </div>

            {/* Height */}
            <div className={`p-4 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
              isDark ? 'bg-gray-700/30 border border-gray-600/30' : 'bg-white/60 border border-gray-200/40'
            } shadow-md hover:shadow-lg`}>
              <div className="flex items-center">
                <div className="text-2xl mr-3">📏</div>
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wider ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>Taille</div>
                  <div className={`font-black text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {userProfile.height} cm
                  </div>
                </div>
              </div>
            </div>

            {/* Duration */}
            <div className={`p-4 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
              isDark ? 'bg-gray-700/30 border border-gray-600/30' : 'bg-white/60 border border-gray-200/40'
            } shadow-md hover:shadow-lg`}>
              <div className="flex items-center">
                <div className="text-2xl mr-3">⏱️</div>
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wider ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>Durée</div>
                  <div className={`font-black text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {userProfile.duration === '1-month' ? '1 mois' :
                     userProfile.duration === '3-months' ? '3 mois' :
                     userProfile.duration === '6-months' ? '6 mois' :
                     userProfile.duration || '1 mois'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className={`flex rounded-2xl p-2 shadow-lg ${
            isDark ? 'bg-gray-800/50 border border-gray-700' : 'bg-white/80 border border-gray-200'
          }`}>
            <button
              onClick={() => setActiveTab('nutrition')}
              className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 ${
                activeTab === 'nutrition'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                  : isDark 
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Plan Nutritionnel
            </button>
            <button
              onClick={() => setActiveTab('exercise')}
              className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 ${
                activeTab === 'exercise'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg'
                  : isDark 
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Plan d'Exercice
            </button>
          </div>
        </div>

        {/* Enhanced Content */}
        {activeTab === 'nutrition' && (
          <div className={`rounded-3xl p-8 shadow-2xl backdrop-blur-sm ${
            isDark ? 'bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-700/50' 
                   : 'bg-gradient-to-br from-white/90 to-gray-50/90 border border-gray-200/50'
          }`}>
            <div className="text-center mb-8">
              <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Plan Nutritionnel 7 Jours
              </h2>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Type de régime: {nutritionPlan.diet} | Cliquez sur n'importe quel repas pour des idées de recettes!
              </p>
            </div>
            
            <div className="space-y-6">
              {Object.entries(nutritionPlan.weeklyMeals).map(([day, meals]) => (
                <div key={day} className={`rounded-2xl p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl border ${dayColors[day]}`}>
                  <div className="flex items-center mb-6">
                    <div className={`px-6 py-3 rounded-2xl font-bold text-lg mr-4 ${dayHeaderColors[day]}`}>
                      {dayLabels[day]}
                    </div>
                  </div>
                  <div className="grid md:grid-cols-4 gap-4">
                    {Object.entries(meals).map(([mealType, meal]) => (
                      <div key={mealType} className={`p-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:-translate-y-1 ${
                        isDark 
                          ? 'bg-gray-800/50 backdrop-blur-sm hover:bg-gray-700/60 border border-gray-600/30' 
                          : 'bg-white/80 backdrop-blur-sm hover:bg-white/95 border border-gray-200/50'
                      } shadow-md hover:shadow-xl`}>
                        <div className="text-center">
                          <div className="text-2xl mb-2">
                            {mealType === 'breakfast' ? '🌅' : 
                             mealType === 'lunch' ? '☀️' : 
                             mealType === 'dinner' ? '🌙' : '🍎'}
                          </div>
                          <h4 className={`font-bold text-sm uppercase tracking-wide mb-3 ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            {mealType === 'breakfast' ? 'Petit-déjeuner' : 
                             mealType === 'lunch' ? 'Déjeuner' : 
                             mealType === 'dinner' ? 'Dîner' : 'Collation'}
                          </h4>
                          <button
                            onClick={() => handleMealClick(meal)}
                            className={`font-bold text-base leading-tight hover:underline transition-colors duration-200 ${
                              isDark ? 'text-white hover:text-green-400' : 'text-gray-900 hover:text-green-600'
                            }`}
                          >
                            {meal}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'exercise' && (
          <div className={`rounded-3xl p-8 shadow-2xl backdrop-blur-sm ${
            isDark ? 'bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-700/50' 
                   : 'bg-gradient-to-br from-white/90 to-gray-50/90 border border-gray-200/50'
          }`}>
            <div className="text-center mb-8">
              <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Plan d'Exercice 7 Jours
              </h2>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Niveau de fitness: {userProfile.level || 'normal'} | Cliquez sur n'importe quel exercice pour des tutoriels vidéo!
              </p>
            </div>
            
            <div className="space-y-6">
              {Object.entries(exercisePlan).map(([day, plan]) => (
                <div key={day} className={`rounded-2xl p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl border ${dayColors[day]}`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className={`px-6 py-3 rounded-2xl font-bold text-lg mr-4 ${dayHeaderColors[day]}`}>
                        {dayLabels[day]}
                      </div>
                      <div className={`px-4 py-2 rounded-xl font-semibold text-sm ${
                        isDark ? 'bg-gray-700/50 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}>
                        Focus: {plan.focus === 'Upper Body' ? 'Haut du corps' :
                                plan.focus === 'Lower Body' ? 'Bas du corps' :
                                plan.focus === 'Full Body' ? 'Corps entier' :
                                plan.focus === 'Cardio' ? 'Cardio' :
                                plan.focus === 'Flexibility' ? 'Flexibilité' :
                                plan.focus === 'Active Recovery' ? 'Récupération active' :
                                plan.focus === 'Rest' ? 'Repos' : plan.focus}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid gap-3">
                    {plan.exercises.map((exercise, index) => (
                      <div key={index} className={`p-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:-translate-y-1 ${
                        isDark 
                          ? 'bg-gray-800/50 backdrop-blur-sm hover:bg-gray-700/60 border border-gray-600/30' 
                          : 'bg-white/80 backdrop-blur-sm hover:bg-white/95 border border-gray-200/50'
                      } shadow-md hover:shadow-xl`}>
                        <button
                          onClick={() => handleExerciseClick(exercise)}
                          className={`flex items-center w-full text-left group ${
                            isDark ? 'text-white hover:text-blue-400' : 'text-gray-900 hover:text-blue-600'
                          }`}
                        >
                          <div className="text-2xl mr-4">
                            {plan.focus === 'Upper Body' || plan.focus === 'Lower Body' || plan.focus === 'Full Body' ? '💪' :
                             plan.focus === 'Cardio' ? '🏃‍♂️' :
                             plan.focus === 'Flexibility' ? '🧘‍♀️' :
                             plan.focus === 'Active Recovery' ? '🚶‍♂️' :
                             plan.focus === 'Rest' ? '😴' : '💪'}
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-lg mb-1 group-hover:underline transition-all duration-200">
                              • {exercise}
                            </div>
                            <div className={`text-sm font-medium ${
                              isDark ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              Cliquez pour tutoriel vidéo
                            </div>
                          </div>
                          <div className="text-lg opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                            🔗
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompleteProgramme;
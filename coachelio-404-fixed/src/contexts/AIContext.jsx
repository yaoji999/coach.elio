import React, { createContext, useContext, useState } from 'react';

const AIContext = createContext();

export const useAI = () => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};

export const AIProvider = ({ children }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  // AI-powered meal suggestions based on user preferences and history
  const generateMealSuggestions = async (userProfile, currentMeals = []) => {
    setIsGenerating(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const { dietType, goal, age, weight, activityLevel } = userProfile;
    
    // AI logic for meal suggestions
    const suggestions = {
      breakfast: generateAIMealOptions('breakfast', dietType, goal),
      lunch: generateAIMealOptions('lunch', dietType, goal),
      dinner: generateAIMealOptions('dinner', dietType, goal),
      snack: generateAIMealOptions('snack', dietType, goal)
    };
    
    setIsGenerating(false);
    return suggestions;
  };

  // AI-powered exercise recommendations
  const generateExerciseRecommendations = async (userProfile, completedExercises = []) => {
    setIsGenerating(true);
    
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const { goal, fitnessLevel, age } = userProfile;
    
    const recommendations = generateAIExerciseOptions(goal, fitnessLevel, age);
    
    setIsGenerating(false);
    return recommendations;
  };

  // AI-powered motivational messages
  const generateMotivationalMessage = (userProgress) => {
    const messages = {
      high: [
        "🚀 Incroyable ! Vous êtes en feu aujourd'hui !",
        "⭐ Votre détermination est inspirante !",
        "🏆 Vous dépassez tous vos objectifs !",
        "💪 Cette énergie est contagieuse !"
      ],
      medium: [
        "👏 Bon travail, continuez comme ça !",
        "🎯 Vous êtes sur la bonne voie !",
        "💫 Chaque petit pas compte !",
        "🌟 Votre persévérance paie !"
      ],
      low: [
        "🤗 Pas de souci, chaque jour est un nouveau départ !",
        "💙 Soyez indulgent avec vous-même !",
        "🌱 Les petits progrès mènent aux grandes victoires !",
        "☀️ Demain est une nouvelle opportunité !"
      ]
    };
    
    const level = userProgress > 80 ? 'high' : userProgress > 50 ? 'medium' : 'low';
    const messageArray = messages[level];
    return messageArray[Math.floor(Math.random() * messageArray.length)];
  };

  // AI-powered progress insights
  const generateProgressInsights = (progressData) => {
    const insights = [];
    
    if (progressData.weeklyCompletion > 85) {
      insights.push({
        type: 'success',
        message: 'Excellente consistance cette semaine !',
        suggestion: 'Continuez sur cette lancée et augmentez légèrement l\'intensité.'
      });
    } else if (progressData.weeklyCompletion < 40) {
      insights.push({
        type: 'improvement',
        message: 'Il y a de la place pour l\'amélioration.',
        suggestion: 'Essayez de fixer des objectifs plus petits et réalisables.'
      });
    }
    
    return insights;
  };

  return (
    <AIContext.Provider value={{
      isGenerating,
      generateMealSuggestions,
      generateExerciseRecommendations,
      generateMotivationalMessage,
      generateProgressInsights
    }}>
      {children}
    </AIContext.Provider>
  );
};

// Helper functions for AI meal generation
const generateAIMealOptions = (mealType, dietType, goal) => {
  const mealData = {
    breakfast: {
      vegan: ['Smoothie bowl aux fruits', 'Avocado toast', 'Porridge aux graines'],
      vegetarian: ['Omelette aux légumes', 'Pancakes protéinés', 'Yaourt grec'],
      standard: ['Œufs brouillés', 'Sandwich complet', 'Céréales'],
      keto: ['Œufs au bacon', 'Avocat-œuf', 'Omelette au fromage']
    },
    // Add other meal types...
  };
  
  const options = mealData[mealType]?.[dietType] || mealData[mealType]?.standard || [];
  return options.slice(0, 3).map(name => ({
    name,
    calories: Math.floor(Math.random() * 200) + 200,
    aiRecommended: true,
    reason: `Optimal pour votre objectif: ${goal}`
  }));
};

const generateAIExerciseOptions = (goal, level, age) => {
  const exercises = {
    'lose_weight': ['Cardio HIIT', 'Marche rapide', 'Vélo'],
    'gain_muscle': ['Squats', 'Push-ups', 'Développé couché'],
    'maintain': ['Yoga', 'Natation', 'Étirements']
  };
  
  const baseExercises = exercises[goal] || exercises.maintain;
  
  return baseExercises.map(name => ({
    name,
    duration: `${15 + Math.floor(Math.random() * 30)} min`,
    difficulty: level,
    aiRecommended: true,
    personalizedTip: `Adapté à votre âge (${age} ans) et niveau`
  }));
};
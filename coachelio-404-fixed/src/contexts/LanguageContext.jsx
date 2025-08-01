import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Translations
const translations = {
  en: {
    // Landing Page
    welcome: 'Welcome to ELIO',
    subtitle: 'Your Complete Wellness Journey Starts Here',
    getStarted: 'Get Started',
    viewPlans: 'View Plans',
    features: 'Features',
    personalizedNutrition: 'Personalized Nutrition',
    customWorkouts: 'Custom Workouts',
    progressTracking: 'Progress Tracking',
    
    // Profile Setup
    profileSetup: 'Set Up Your Profile',
    personalInfo: 'Personal Information',
    name: 'Name',
    age: 'Age',
    weight: 'Weight (kg)',
    height: 'Height (cm)',
    goal: 'Fitness Goal',
    loseWeight: 'Lose Weight',
    gainMuscle: 'Gain Muscle',
    maintain: 'Maintain Weight',
    dietType: 'Diet Type',
    vegan: 'Vegan',
    vegetarian: 'Vegetarian',
    standard: 'Standard (No restrictions)',
    keto: 'Keto',
    halal: 'Halal',
    glutenFree: 'Gluten-Free',
    fitnessLevel: 'Fitness Level',
    beginner: 'Beginner',
    intermediate: 'Normal',
    advanced: 'Advanced',
    activityLevel: 'Activity Level',
    sedentary: 'Sedentary',
    active: 'Active',
    veryActive: 'Very Active',
    duration: 'Program Duration',
    weeks: 'weeks',
    continue: 'Continue',
    back: 'Back',
    
    // Dashboard
    dashboard: 'Dashboard',
    welcomeBack: 'Welcome back',
    weeklyProgress: 'Weekly Progress',
    currentStreak: 'Current Streak',
    days: 'days',
    todaysGoals: 'Today\'s Goals',
    mealsCompleted: 'Meals Completed',
    exercisesCompleted: 'Exercises Completed',
    quickActions: 'Quick Actions',
    viewNutrition: 'View Nutrition Plan',
    startWorkout: 'Start Workout',
    trackProgress: 'Track Progress',
    achievements: 'Achievements',
    newbie: 'Newbie',
    consistent: 'Consistent',
    dedicated: 'Dedicated',
    
    // Common
    loading: 'Loading...',
    calories: 'calories',
    protein: 'Protein',
    carbs: 'Carbs',
    fats: 'Fats',
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snack: 'Snack',
    exercise: 'Exercise',
    nutrition: 'Nutrition',
    settings: 'Settings',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    language: 'Language',
    french: 'Français',
    english: 'English'
  },
  fr: {
    // Landing Page
    welcome: 'Bienvenue chez ELIO',
    subtitle: 'Votre Parcours Bien-être Complet Commence Ici',
    getStarted: 'Commencer',
    viewPlans: 'Voir les Plans',
    features: 'Fonctionnalités',
    personalizedNutrition: 'Nutrition Personnalisée',
    customWorkouts: 'Entraînements Personnalisés',
    progressTracking: 'Suivi des Progrès',
    
    // Profile Setup
    profileSetup: 'Configurer Votre Profil',
    personalInfo: 'Informations Personnelles',
    name: 'Nom',
    age: 'Âge',
    weight: 'Poids (kg)',
    height: 'Taille (cm)',
    goal: 'Objectif Fitness',
    loseWeight: 'Perdre du Poids',
    gainMuscle: 'Prendre du Muscle',
    maintain: 'Maintenir le Poids',
    dietType: 'Type de Régime',
    vegan: 'Végétalien',
    vegetarian: 'Végétarien',
    standard: 'Standard (Aucune restriction)',
    keto: 'Kéto',
    halal: 'Halal',
    glutenFree: 'Sans Gluten',
    fitnessLevel: 'Niveau de Forme',
    beginner: 'Débutant',
    intermediate: 'Normal',
    advanced: 'Avancé',
    activityLevel: 'Niveau d\'Activité',
    sedentary: 'Sédentaire',
    active: 'Actif',
    veryActive: 'Très Actif',
    duration: 'Durée du Programme',
    weeks: 'semaines',
    continue: 'Continuer',
    back: 'Retour',
    
    // Dashboard
    dashboard: 'Tableau de Bord',
    welcomeBack: 'Content de vous revoir',
    weeklyProgress: 'Progrès Hebdomadaire',
    currentStreak: 'Série Actuelle',
    days: 'jours',
    todaysGoals: 'Objectifs d\'Aujourd\'hui',
    mealsCompleted: 'Repas Complétés',
    exercisesCompleted: 'Exercices Complétés',
    quickActions: 'Actions Rapides',
    viewNutrition: 'Voir le Plan Nutritionnel',
    startWorkout: 'Commencer l\'Entraînement',
    trackProgress: 'Suivre les Progrès',
    achievements: 'Réalisations',
    newbie: 'Débutant',
    consistent: 'Constant',
    dedicated: 'Dévoué',
    
    // Common
    loading: 'Chargement...',
    calories: 'calories',
    protein: 'Protéines',
    carbs: 'Glucides',
    fats: 'Lipides',
    breakfast: 'Petit-déjeuner',
    lunch: 'Déjeuner',
    dinner: 'Dîner',
    snack: 'Collation',
    exercise: 'Exercice',
    nutrition: 'Nutrition',
    settings: 'Paramètres',
    darkMode: 'Mode Sombre',
    lightMode: 'Mode Clair',
    language: 'Langue',
    french: 'Français',
    english: 'English'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    // Check localStorage for saved language
    const savedLanguage = localStorage.getItem('elio-language');
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage);
    } else {
      // Check browser language
      const browserLang = navigator.language.split('-')[0];
      if (translations[browserLang]) {
        setLanguage(browserLang);
      }
    }
  }, []);

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('elio-language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'fr' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
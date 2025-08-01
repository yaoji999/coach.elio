import React, { useState, useEffect } from 'react';

const ExerciseVideos = ({ userProfile, onBack }) => {
  const [currentDay, setCurrentDay] = useState(1);
  const [exercises, setExercises] = useState([]);
  const [completedExercises, setCompletedExercises] = useState(new Set());
  const [loading, setLoading] = useState(true);

  // Exercise database with YouTube video IDs
  const exerciseDatabase = {
    'lose_weight': {
      beginner: [
        { 
          name: '20 min Brisk Walking', 
          type: 'Cardio', 
          duration: '20 min', 
          difficulty: 'Easy',
          videoId: 'gC_L9qAHVJ8', // Walking workout
          description: 'A gentle walking workout perfect for beginners to boost metabolism'
        },
        { 
          name: 'Bodyweight Squats', 
          type: 'Strength', 
          reps: '3 sets x 10 reps', 
          difficulty: 'Easy',
          videoId: '42bFodPahBU', // Bodyweight squats
          description: 'Learn proper squat form to strengthen your legs and glutes'
        },
        { 
          name: 'Wall Push-ups', 
          type: 'Strength', 
          reps: '3 sets x 8 reps', 
          difficulty: 'Easy',
          videoId: 'XeYS-jAOaHc', // Wall push-ups
          description: 'Modified push-ups against the wall for building upper body strength'
        },
        { 
          name: 'Gentle Yoga Flow', 
          type: 'Flexibility', 
          duration: '15 min', 
          difficulty: 'Easy',
          videoId: 'v7AYKMP6rOE', // Beginner yoga
          description: 'Relaxing yoga sequence to improve flexibility and reduce stress'
        }
      ],
      intermediate: [
        { 
          name: '30 min HIIT Cardio', 
          type: 'Cardio', 
          duration: '30 min', 
          difficulty: 'Medium',
          videoId: 'ML6v2QKBi3M', // HIIT workout
          description: 'High-intensity interval training to maximize calorie burn'
        },
        { 
          name: 'Push-ups', 
          type: 'Strength', 
          reps: '3 sets x 15 reps', 
          difficulty: 'Medium',
          videoId: 'IODxDxX7oi4', // Perfect push-up form
          description: 'Standard push-ups for building chest, shoulder, and arm strength'
        },
        { 
          name: 'Lunges', 
          type: 'Strength', 
          reps: '3 sets x 12 each leg', 
          difficulty: 'Medium',
          videoId: 'rvqKsPjRmzQ', // Proper lunge form
          description: 'Dynamic lunges to strengthen legs and improve balance'
        },
        { 
          name: 'Vinyasa Yoga Flow', 
          type: 'Flexibility', 
          duration: '20 min', 
          difficulty: 'Medium',
          videoId: 'oBu-pQG6sTY', // Vinyasa flow
          description: 'Flowing yoga sequence linking breath with movement'
        }
      ],
      advanced: [
        { 
          name: '45 min Running', 
          type: 'Cardio', 
          duration: '45 min', 
          difficulty: 'Hard',
          videoId: 'kVnyY17VS9Y', // Running tips
          description: 'Extended running session for advanced cardiovascular fitness'
        },
        { 
          name: 'Burpees', 
          type: 'Strength', 
          reps: '4 sets x 10 reps', 
          difficulty: 'Hard',
          videoId: 'dZgsuOjkJc4', // Burpee technique
          description: 'Full-body explosive movement combining strength and cardio'
        },
        { 
          name: 'Mountain Climbers', 
          type: 'Strength', 
          reps: '4 sets x 20 reps', 
          difficulty: 'Hard',
          videoId: 'nmwgirgXLYM', // Mountain climbers
          description: 'Fast-paced core and cardio exercise for total body conditioning'
        },
        { 
          name: 'Power Yoga', 
          type: 'Flexibility', 
          duration: '30 min', 
          difficulty: 'Hard',
          videoId: 'GLy2rYHwUqY', // Power yoga
          description: 'Intense yoga practice combining strength, flexibility, and endurance'
        }
      ]
    },
    'gain_muscle': {
      beginner: [
        { 
          name: 'Bodyweight Squats', 
          type: 'Strength', 
          reps: '3 sets x 12 reps', 
          difficulty: 'Easy',
          videoId: '42bFodPahBU',
          description: 'Foundation movement for building leg and glute strength'
        },
        { 
          name: 'Modified Push-ups', 
          type: 'Strength', 
          reps: '3 sets x 10 reps', 
          difficulty: 'Easy',
          videoId: 'XeYS-jAOaHc',
          description: 'Beginner-friendly push-up variations to build upper body strength'
        },
        { 
          name: 'Plank Hold', 
          type: 'Core', 
          duration: '3 sets x 30 sec', 
          difficulty: 'Easy',
          videoId: 'B296mZDhrP4', // Plank tutorial
          description: 'Static core exercise to build stability and strength'
        },
        { 
          name: 'Basic Stretching', 
          type: 'Flexibility', 
          duration: '10 min', 
          difficulty: 'Easy',
          videoId: 'g_tea8ZNk5A', // Full body stretch
          description: 'Essential stretches for muscle recovery and flexibility'
        }
      ],
      intermediate: [
        { 
          name: 'Weighted Squats', 
          type: 'Strength', 
          reps: '4 sets x 10 reps', 
          difficulty: 'Medium',
          videoId: 'ultWZbUMPL8', // Goblet squats
          description: 'Add resistance to squats for increased muscle building'
        },
        { 
          name: 'Standard Push-ups', 
          type: 'Strength', 
          reps: '4 sets x 12 reps', 
          difficulty: 'Medium',
          videoId: 'IODxDxX7oi4',
          description: 'Classic push-ups for building chest, shoulders, and triceps'
        },
        { 
          name: 'Dumbbell Rows', 
          type: 'Strength', 
          reps: '4 sets x 10 reps', 
          difficulty: 'Medium',
          videoId: 'pYcpY20QaE8', // Dumbbell rows
          description: 'Strengthen your back and biceps with proper rowing technique'
        },
        { 
          name: 'Hatha Yoga', 
          type: 'Flexibility', 
          duration: '15 min', 
          difficulty: 'Medium',
          videoId: 'qX9FSZJu448', // Hatha yoga
          description: 'Gentle yoga practice focusing on alignment and breathing'
        }
      ],
      advanced: [
        { 
          name: 'Deadlifts', 
          type: 'Strength', 
          reps: '4 sets x 8 reps', 
          difficulty: 'Hard',
          videoId: 'op9kVnSso6Q', // Deadlift form
          description: 'Master the deadlift for total body strength and muscle mass'
        },
        { 
          name: 'Weighted Push-ups', 
          type: 'Strength', 
          reps: '4 sets x 12 reps', 
          difficulty: 'Hard',
          videoId: 'sJj05i5VXk0', // Weighted push-ups
          description: 'Advanced push-up variation with added resistance'
        },
        { 
          name: 'Pull-ups', 
          type: 'Strength', 
          reps: '4 sets x 8 reps', 
          difficulty: 'Hard',
          videoId: 'eGo4IYlbE5g', // Pull-up tutorial
          description: 'Ultimate upper body exercise for back and arm development'
        },
        { 
          name: 'Ashtanga Yoga', 
          type: 'Flexibility', 
          duration: '25 min', 
          difficulty: 'Hard',
          videoId: 'B8N5wzkKdcU', // Ashtanga yoga
          description: 'Dynamic yoga practice combining strength, flexibility, and stamina'
        }
      ]
    },
    'maintain': {
      beginner: [
        { 
          name: '25 min Walking', 
          type: 'Cardio', 
          duration: '25 min', 
          difficulty: 'Easy',
          videoId: 'gC_L9qAHVJ8',
          description: 'Steady-paced walking for cardiovascular health'
        },
        { 
          name: 'Light Resistance Band', 
          type: 'Strength', 
          reps: '3 sets x 15 reps', 
          difficulty: 'Easy',
          videoId: 'aFfQiA5tzq4', // Resistance band workout
          description: 'Gentle strength training using resistance bands'
        },
        { 
          name: 'Gentle Stretches', 
          type: 'Flexibility', 
          duration: '10 min', 
          difficulty: 'Easy',
          videoId: 'g_tea8ZNk5A',
          description: 'Relaxing stretches to maintain flexibility and reduce tension'
        },
        { 
          name: 'Beginner Yoga', 
          type: 'Yoga', 
          duration: '20 min', 
          difficulty: 'Easy',
          videoId: 'v7AYKMP6rOE',
          description: 'Accessible yoga practice for all fitness levels'
        }
      ]
    }
  };

  const generateExercises = (goal, fitnessLevel, day) => {
    const goal_key = goal?.replace('_', '_') || 'maintain';
    const level = fitnessLevel || 'beginner';
    const exerciseOptions = exerciseDatabase[goal_key]?.[level] || exerciseDatabase['maintain']['beginner'];
    
    const dailyExercises = [];
    const numExercises = 3;
    for (let i = 0; i < numExercises; i++) {
      const exerciseIndex = ((day - 1) * numExercises + i) % exerciseOptions.length;
      dailyExercises.push(exerciseOptions[exerciseIndex]);
    }
    
    return dailyExercises;
  };

  const handleExerciseClick = (exerciseName) => {
    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(exerciseName + ' exercise tutorial')}`;
    window.open(googleSearchUrl, '_blank');
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const generatedExercises = generateExercises(
        userProfile?.goal || 'maintain',
        userProfile?.fitnessLevel || 'beginner',
        currentDay
      );
      setExercises(generatedExercises);
      setLoading(false);
    }, 500);
  }, [currentDay, userProfile]);

  const toggleExerciseComplete = (exerciseIndex) => {
    const newCompleted = new Set(completedExercises);
    if (newCompleted.has(exerciseIndex)) {
      newCompleted.delete(exerciseIndex);
    } else {
      newCompleted.add(exerciseIndex);
    }
    setCompletedExercises(newCompleted);
  };



  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <button 
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </button>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setCurrentDay(Math.max(1, currentDay - 1))}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              disabled={currentDay === 1}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="text-lg font-medium">Day {currentDay}</span>
            <button 
              onClick={() => setCurrentDay(currentDay + 1)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-600 mb-2">Exercise Plan & Tutorials</h1>
          <p className="text-gray-600 mb-8">
            Choose from our curated collection of workout exercises. Click on any exercise to search for tutorials on Google.
          </p>
          <p className="text-gray-600">
            Personalized for your {userProfile?.goal?.replace('_', ' ')} goal • {userProfile?.fitnessLevel} level
          </p>
          <div className="mt-4 bg-green-50 rounded-lg p-4 inline-block">
            <p className="text-green-700 font-medium">
              Progress: {completedExercises.size} / {exercises.length} exercises completed today
            </p>
          </div>
        </div>

        {/* Exercise Videos */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Loading your exercises...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exercises.map((exercise, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow duration-200 cursor-pointer"
                   onClick={() => handleExerciseClick(exercise.name)}>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      exercise.type === 'Cardio' ? 'bg-red-100 text-red-700' :
                      exercise.type === 'Strength' ? 'bg-blue-100 text-blue-700' :
                      exercise.type === 'Flexibility' || exercise.type === 'Yoga' ? 'bg-purple-100 text-purple-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {exercise.type}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      exercise.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                      exercise.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {exercise.difficulty}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{exercise.name}</h3>
                  
                  <div className="mb-3">
                    <span className="text-green-600 font-medium text-sm">
                      {exercise.duration || exercise.reps}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{exercise.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 text-sm font-medium hover:text-blue-700">
                      Click for Tutorial →
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExerciseComplete(index);
                      }}
                      className={`flex items-center px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 ${
                        completedExercises.has(index)
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {completedExercises.has(index) ? (
                        <>
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Done
                        </>
                      ) : (
                        'Mark Done'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Motivation Section */}
        <div className="mt-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Keep Going! 💪</h3>
          <p className="text-lg opacity-90 mb-4">
            Every workout brings you closer to your fitness goals
          </p>
          <p className="opacity-75">
            Remember: Progress, not perfection. You're doing amazing!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExerciseVideos;
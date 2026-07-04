/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Dumbbell, 
  TrendingUp, 
  User, 
  Check, 
  Smartphone, 
  Flame, 
  Sparkles, 
  RefreshCw, 
  Info,
  Droplet,
  Brain,
  MessageSquare,
  Globe,
  MapPin,
  Sun,
  Moon
} from 'lucide-react';

import { NutritionSummary, MealGoal, MealLog, WorkoutSession, Language, Exercise, UserProfile } from './types';
import { 
  INITIAL_NUTRITION, 
  INITIAL_MEAL_GOALS, 
  INITIAL_WORKOUT_SESSION, 
  WEIGHT_HISTORY,
  USER_PROFILE_DATA
} from './data';

import NutritionPlanScreen from './components/NutritionPlanScreen';
import AddBreakfastScreen from './components/AddBreakfastScreen';
import WorkoutScreen from './components/WorkoutScreen';
import ChestDetailsScreen from './components/ChestDetailsScreen';
import StatsScreen from './components/StatsScreen';
import ProfileScreen from './components/ProfileScreen';
import AICoachScreen from './components/AICoachScreen';
import GymsScreen from './components/GymsScreen';
import InboxScreen from './components/InboxScreen';
import LiveWorkoutPlayer from './components/LiveWorkoutPlayer';
import AIPlannerScreen from './components/AIPlannerScreen';
import { TRANSLATIONS } from './translations';

export default function App() {
  // Navigation States
  const [activeTab, setActiveTab] = useState<'nutrition' | 'workout' | 'gyms' | 'inbox' | 'profile' | 'stats' | 'coach'>('nutrition');
  const [subView, setSubView] = useState<null | 'add-breakfast' | 'chest-details' | 'live-workout' | 'ai-planner'>(null);
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [language, setLanguage] = useState<Language>('en');
  const [activeMealCategory, setActiveMealCategory] = useState<'breakfast' | 'lunch' | 'dinner' | 'snacks'>('breakfast');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Core App States (fully synchronized!)
  const [profile, setProfile] = useState<UserProfile>(USER_PROFILE_DATA);
  const [nutrition, setNutrition] = useState<NutritionSummary>(INITIAL_NUTRITION);
  const [mealGoals, setMealGoals] = useState<MealGoal[]>(INITIAL_MEAL_GOALS);
  const [mealLogs, setMealLogs] = useState<MealLog[]>([]);
  const [workoutSession, setWorkoutSession] = useState<WorkoutSession>(INITIAL_WORKOUT_SESSION);
  const [weightHistory, setWeightHistory] = useState(WEIGHT_HISTORY);

  // Real-time synchronization: Recalculate training & nutrition formulas dynamically when user profile attributes change
  React.useEffect(() => {
    const weight = profile.weightKg;

    // 1. Calculate new calorie targets & macronutrient split
    // Scaled relative to design defaults (TDEE baseline, protein = 1.57 * weight, carbs = 2.78 * weight, fat = 0.89 * weight)
    const newGoal = Math.round(weight * 27.627);
    const carbsGoal = Math.round(weight * 2.781);
    const proteinGoal = Math.round(weight * 1.569);
    const fatGoal = Math.round(weight * 0.893);

    setNutrition(prev => ({
      ...prev,
      goal: newGoal,
      carbsGoal,
      proteinGoal,
      fatGoal
    }));

    // 2. Proportionately update meal goals
    setMealGoals(prev => prev.map(meal => {
      let fraction = 0.258; // default breakfast
      if (meal.category === 'lunch') fraction = 0.533;
      else if (meal.category === 'dinner') fraction = 0.342;
      else if (meal.category === 'snacks') fraction = 0.067;

      return {
        ...meal,
        goal: Math.round(newGoal * fraction)
      };
    }));

    // 3. Dynamically scale the exercise routine weight recommendations based on athletic capacity & current bodyweight ratio!
    // Base defaults are calibrated at 78.4kg
    const ratio = weight / 78.4;
    setWorkoutSession(prev => ({
      ...prev,
      exercises: prev.exercises.map(ex => {
        return {
          ...ex,
          sets: ex.sets.map((set) => {
            // Calculate a baseline weight for this exercise/set at 78.4 kg
            let baselineWeight = 60; // bench default
            if (ex.id === 'ex-1') baselineWeight = 60;
            else if (ex.id === 'ex-2') baselineWeight = 20;
            else if (ex.id === 'ex-3') baselineWeight = 25;
            else if (ex.id === 'ex-4') baselineWeight = 10;
            else if (ex.id === 'ex-5') baselineWeight = 25;

            // Scale baseline weight by current ratio, rounded to nearest 2.5 kg for hyper-realistic plates
            const rawWeight = baselineWeight * ratio;
            const step = 2.5;
            const scaledWeight = Math.max(step, Math.round(rawWeight / step) * step);

            return {
              ...set,
              weight: scaledWeight
            };
          })
        };
      })
    }));

  }, [profile.weightKg, profile.heightCm, profile.age]);

  // Handle synchronized biometrics update from profile screen
  const handleUpdateProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    
    // Synced weight updates in chart history!
    if (newProfile.weightKg !== profile.weightKg) {
      setWeightHistory(prev => {
        if (prev.length === 0) return prev;
        const updated = [...prev];
        // Modify the last element to represent the current tuner weight
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          weight: newProfile.weightKg
        };
        return updated;
      });
    }
  };

  // Simulated feedback states
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Reset all logging state to original design
  const handleResetState = () => {
    setNutrition(INITIAL_NUTRITION);
    setMealGoals(INITIAL_MEAL_GOALS);
    setMealLogs([]);
    setWorkoutSession(INITIAL_WORKOUT_SESSION);
    setWeightHistory(WEIGHT_HISTORY);
    setProfile(USER_PROFILE_DATA);
    setActiveTab('nutrition');
    setSubView(null);
    setSelectedDay(1);
    setLanguage('en');
    triggerToast("Dashboard reset to initial design parameters.");
  };

  // Nutrition Event: Add custom food
  const handleAddFood = (
    name: string,
    brand: string,
    amount: number,
    calories: number,
    carbs: number,
    protein: number,
    fat: number,
    category: 'breakfast' | 'lunch' | 'dinner' | 'snacks'
  ) => {
    // 1. Append to food logs
    const newLog: MealLog = {
      id: `log-${Date.now()}`,
      category,
      name,
      brand,
      amount,
      unit: 'g',
      calories,
      carbs,
      protein,
      fat,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMealLogs(prev => [...prev, newLog]);

    // 2. Recalculate macro summaries
    setNutrition(prev => ({
      ...prev,
      intake: prev.intake + calories,
      carbsIntake: prev.carbsIntake + carbs,
      proteinIntake: prev.proteinIntake + protein,
      fatIntake: prev.fatIntake + fat
    }));

    // Go back to plan screen
    setSubView(null);
    setActiveTab('nutrition');
    triggerToast(language === 'en' ? `Logged ${name} (${calories} kcal) to ${category}!` : `បានកត់ត្រា ${name} (${calories} កាឡូរី) ទៅអាហារ ${category}!`);
  };

  // Workout Event: Toggle set completion status
  const handleToggleSet = (exerciseId: string, setIndex: number) => {
    setWorkoutSession(prev => {
      const updatedExercises = prev.exercises.map(ex => {
        if (ex.id !== exerciseId) return ex;
        
        const updatedSets = ex.sets.map((set, idx) => {
          if (idx !== setIndex) return set;
          return { ...set, completed: !set.completed };
        });

        // Determine if all sets are completed to mark whole exercise as complete
        const allCompleted = updatedSets.every(s => s.completed);

        return {
          ...ex,
          sets: updatedSets,
          completed: allCompleted
        };
      });

      return {
        ...prev,
        exercises: updatedExercises
      };
    });
  };

  // Workout Event: Confirm workout logs completed
  const handleFinishWorkout = () => {
    setWorkoutSession(prev => ({
      ...prev,
      completed: true
    }));
    
    // Add burned calories to nutrition burn total
    setNutrition(prev => ({
      ...prev,
      burned: prev.burned + 340
    }));

    setSubView(null);
    setActiveTab('workout');
    triggerToast(language === 'en' ? "Day 1 Chest logged! +340 kcal added to calorie burns." : "បានកត់ត្រាការហាត់ទ្រូងថ្ងៃទី១! +៣៤០ កាឡូរីបន្ថែម។");
  };

  // Workout Event: Log live workout
  const handleLogLiveWorkout = (calories: number, durationMinutes: number) => {
    setNutrition(prev => ({
      ...prev,
      burned: prev.burned + calories
    }));
    setSubView(null);
    setActiveTab('workout');
    triggerToast(language === 'en' 
      ? `Live Workout logged! +${calories} kcal added to daily burn.` 
      : `បានកត់ត្រាការហាត់ផ្ទាល់! +${calories} កាឡូរីបន្ថែម។`
    );
  };

  // Workout Event: Add custom exercise
  const handleAddExercise = (newExercise: Exercise) => {
    setWorkoutSession(prev => ({
      ...prev,
      exercises: [...prev.exercises, newExercise]
    }));
    triggerToast(language === 'en' ? `Added ${newExercise.name} to routine!` : `បានបន្ថែមលំហាត់ ${newExercise.name}!`);
  };

  // Stats Event: Add new weight log
  const handleAddWeightLog = (weight: number) => {
    const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
    setWeightHistory(prev => [
      ...prev,
      { date: todayStr, weight }
    ]);
    triggerToast(language === 'en' ? `Logged new weight: ${weight} kg` : `បានកត់ត្រាទម្ងន់ថ្មី៖ ${weight} គីឡូក្រាម`);
  };

  // Handles clicking a meal card
  const handleMealCardClick = (category: 'breakfast' | 'lunch' | 'dinner' | 'snacks') => {
    setActiveMealCategory(category);
    setSubView('add-breakfast');
  };

  return (
    <div className={`min-h-screen flex flex-col md:flex-row transition-colors duration-300 ${
      theme === 'dark' ? 'dark-theme bg-[#0b0d10] text-[#a0a5b5]' : 'light-theme bg-[#f1f5f9] text-slate-700'
    }`}>
      
      {/* Sidebar: Interactive Prototype Companion Panel */}
     
      {/* Main Column: Smartphone Device Emulator Container */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 lg:p-12 relative overflow-hidden">
        {/* Atmosphere Glowing Ambient Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#76e2a1]/3 rounded-full blur-3xl -z-10 pointer-events-none" />

        {/* Smartphone Shell Frame */}
        <div className={`relative w-full max-w-[375px] h-[780px] rounded-[44px] border-[10px] shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          theme === 'dark' ? 'bg-[#111317] border-[#1f222a]' : 'bg-[#f8fafc] border-slate-300'
        }`}>
          
          {/* Phone Speaker & Camera Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#1f222a] rounded-b-2xl z-40 flex items-center justify-center space-x-1.5">
            <div className="w-10 h-1 bg-black/40 rounded-full" />
            <div className="w-2.5 h-2.5 bg-[#111317] rounded-full" />
          </div>

          {/* Inner Screen Viewport */}
          <div className={`flex-1 h-full flex flex-col relative pt-6 overflow-hidden transition-colors duration-300 ${
            theme === 'dark' ? 'dark-theme bg-bg-main text-text-main' : 'light-theme bg-bg-main text-text-main'
          }`}>
            
            {/* Real-time Status Bar with interactive theme switcher */}
            <div className="flex items-center justify-between px-5 py-1 text-[10px] font-mono tracking-tight text-text-muted shrink-0 select-none border-b border-border-main/20">
              <span className="font-bold">9:41 AM</span>
              <div className="flex items-center space-x-2">
                <button
                  id="btn-status-bar-theme-toggle"
                  onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
                  className="p-1 rounded-md hover:bg-bg-hover transition-colors text-text-main flex items-center justify-center cursor-pointer"
                  title="Toggle Visual Theme"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#76e2a1]" /> : <Moon className="w-3.5 h-3.5 text-[#16a34a]" />}
                </button>
                <span className="font-semibold">5G</span>
                <div className="w-5 h-2.5 border border-current rounded-sm p-0.5 flex items-center">
                  <div className="w-full h-full bg-current rounded-[1px]" />
                </div>
              </div>
            </div>
            
            {/* Synchronized Screen Views Router */}
            <div className="flex-1 overflow-hidden">
              {subView === 'add-breakfast' && (
                <AddBreakfastScreen 
                  onBack={() => setSubView(null)}
                  onAddFood={handleAddFood}
                  lang={language}
                  category={activeMealCategory}
                />
              )}

              {subView === 'chest-details' && (
                <ChestDetailsScreen 
                  session={workoutSession}
                  onBack={() => setSubView(null)}
                  onToggleSet={handleToggleSet}
                  onFinishWorkout={handleFinishWorkout}
                  onAddExercise={handleAddExercise}
                  lang={language}
                />
              )}

              {subView === 'live-workout' && (
                <LiveWorkoutPlayer 
                  onBack={() => setSubView(null)}
                  lang={language}
                  onLogWorkout={handleLogLiveWorkout}
                />
              )}

              {subView === 'ai-planner' && (
                <AIPlannerScreen 
                  onBack={() => setSubView(null)}
                  lang={language}
                  userProfile={profile}
                  onApplyPlan={(calories, carbs, protein, fat) => {
                    // Update daily calorie goals
                    setNutrition(prev => ({
                      ...prev,
                      goal: calories,
                      carbsGoal: carbs,
                      proteinGoal: protein,
                      fatGoal: fat
                    }));
                    
                    // Proportionately update meal goals
                    setMealGoals(prev => prev.map(meal => {
                      let fraction = 0.258; // default breakfast
                      if (meal.category === 'lunch') fraction = 0.533;
                      else if (meal.category === 'dinner') fraction = 0.342;
                      else if (meal.category === 'snacks') fraction = 0.067;

                      return {
                        ...meal,
                        goal: Math.round(calories * fraction)
                      };
                    }));

                    triggerToast(language === 'en' ? `AI plan targets applied! New Goal: ${calories} kcal.` : `បានអនុវត្តគម្រោង AI ថ្មី! គោលដៅ៖ ${calories} កាឡូរី។`);
                  }}
                  onAddFoodLog={(name, brand, amount, calories, carbs, protein, fat, category) => {
                    // 1. Append to food logs
                    const newLog: MealLog = {
                      id: `log-${Date.now()}`,
                      category,
                      name,
                      brand,
                      amount,
                      unit: 'g',
                      calories,
                      carbs,
                      protein,
                      fat,
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    };

                    setMealLogs(prev => [...prev, newLog]);

                    // 2. Recalculate macro summaries
                    setNutrition(prev => ({
                      ...prev,
                      intake: prev.intake + calories,
                      carbsIntake: prev.carbsIntake + carbs,
                      proteinIntake: prev.proteinIntake + protein,
                      fatIntake: prev.fatIntake + fat
                    }));

                    triggerToast(language === 'en' ? `Logged ${name} (${calories} kcal) to ${category}!` : `បានកត់ត្រា ${name} (${calories} កាឡូរី) ទៅអាហារ ${category}!`);
                  }}
                />
              )}

              {subView === null && (
                <>
                  {activeTab === 'nutrition' && (
                    <NutritionPlanScreen 
                      nutrition={nutrition}
                      mealGoals={mealGoals}
                      mealLogs={mealLogs}
                      onAddMealClick={handleMealCardClick}
                      onClearLogs={() => {
                        setNutrition(INITIAL_NUTRITION);
                        setMealLogs([]);
                        triggerToast(language === 'en' ? "Logged nutrition data cleared." : "បានសម្អាតកំណត់ត្រាអាហារូបត្ថម្ភ។");
                      }}
                      lang={language}
                      onOpenCoach={() => setActiveTab('coach')}
                      onOpenPlanner={() => setSubView('ai-planner')}
                    />
                  )}

                  {activeTab === 'workout' && (
                    <WorkoutScreen 
                      session={workoutSession}
                      onStartWorkout={() => setSubView('chest-details')}
                      onStartLiveWorkout={() => setSubView('live-workout')}
                      onSelectDay={setSelectedDay}
                      selectedDay={selectedDay}
                      lang={language}
                      onOpenCoach={() => setActiveTab('coach')}
                    />
                  )}

                  {activeTab === 'stats' && (
                    <StatsScreen 
                      onAddWeightLog={handleAddWeightLog}
                      weightHistory={weightHistory}
                      lang={language}
                    />
                  )}

                  {activeTab === 'gyms' && (
                    <GymsScreen 
                      lang={language}
                      onOpenCoach={() => setActiveTab('coach')}
                    />
                  )}

                  {activeTab === 'inbox' && (
                    <InboxScreen 
                      lang={language}
                    />
                  )}

                  {activeTab === 'profile' && (
                    <ProfileScreen 
                      lang={language}
                      onToggleLanguage={setLanguage}
                      profile={profile}
                      onUpdateProfile={handleUpdateProfile}
                    />
                  )}

                  {activeTab === 'coach' && (
                    <AICoachScreen 
                      lang={language}
                      nutrition={nutrition}
                      workoutSession={workoutSession}
                      userProfile={profile}
                    />
                  )}
                </>
              )}
            </div>

            {/* Simulated Floating Feedback Toast */}
            <AnimatePresence>
              {toastMessage && (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-20 left-4 right-4 z-40 bg-black/85 backdrop-blur-md border border-[#76e2a1]/30 p-3 rounded-xl flex items-center space-x-2 text-xs text-white"
                >
                  <div className="w-2 h-2 rounded-full bg-[#76e2a1] animate-pulse" />
                  <span className="flex-1 font-sans">{toastMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Smartphone Navigation Bar */}
            {subView === null && (
              <div className="absolute bottom-0 left-0 right-0 h-[68px] bg-[#15181e]/90 backdrop-blur-lg border-t border-[#1f222a] px-2 flex items-center justify-between z-30">
                {/* Plan */}
                <button
                  id="tab-btn-plan"
                  onClick={() => setActiveTab('nutrition')}
                  className={`flex flex-col items-center justify-center space-y-1 py-1 flex-1 transition-colors ${
                    activeTab === 'nutrition' ? 'text-[#76e2a1]' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <Coffee className="w-4 h-4" />
                  <span className="text-[8.5px] font-bold font-sans tracking-wide truncate">{t.plan}</span>
                </button>

                {/* Workout */}
                <button
                  id="tab-btn-workout"
                  onClick={() => setActiveTab('workout')}
                  className={`flex flex-col items-center justify-center space-y-1 py-1 flex-1 transition-colors ${
                    activeTab === 'workout' ? 'text-[#76e2a1]' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <Dumbbell className="w-4 h-4" />
                  <span className="text-[8.5px] font-bold font-sans tracking-wide truncate">{t.workout}</span>
                </button>

                {/* Gyms / Explore */}
                <button
                  id="tab-btn-gyms"
                  onClick={() => setActiveTab('gyms')}
                  className={`flex flex-col items-center justify-center space-y-1 py-1 flex-1 transition-colors ${
                    activeTab === 'gyms' ? 'text-[#76e2a1]' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span className="text-[8.5px] font-bold font-sans tracking-wide truncate">Gyms</span>
                </button>

                {/* Inbox Messages */}
                <button
                  id="tab-btn-inbox"
                  onClick={() => setActiveTab('inbox')}
                  className={`flex flex-col items-center justify-center space-y-1 py-1 flex-1 transition-colors ${
                    activeTab === 'inbox' ? 'text-[#76e2a1]' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <div className="relative">
                    <MessageSquare className="w-4 h-4" />
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-[#76e2a1] rounded-full" />
                  </div>
                  <span className="text-[8.5px] font-bold font-sans tracking-wide truncate">Inbox</span>
                </button>

                {/* Profile */}
                <button
                  id="tab-btn-profile"
                  onClick={() => setActiveTab('profile')}
                  className={`flex flex-col items-center justify-center space-y-1 py-1 flex-1 transition-colors ${
                    activeTab === 'profile' ? 'text-[#76e2a1]' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span className="text-[8.5px] font-bold font-sans tracking-wide truncate">{t.profile}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  Brain, 
  Sparkles, 
  Scale, 
  Ruler, 
  Calendar, 
  Flame, 
  Check, 
  Plus, 
  Activity,
  Award,
  ChevronRight,
  TrendingDown,
  TrendingUp,
  Dumbbell
} from 'lucide-react';
import { Language, UserProfile, NutritionSummary } from '../types';

interface FoodSuggestion {
  name: string;
  brand: string;
  amount: number;
  calories: number;
  carbs: number;
  protein: number;
  fat: number;
}

interface MealSuggestion {
  category: 'breakfast' | 'lunch' | 'dinner' | 'snacks';
  name: string;
  foods: FoodSuggestion[];
}

interface GeneratedPlan {
  dailyCalories: number;
  carbsGoal: number;
  proteinGoal: number;
  fatGoal: number;
  explanation: string;
  meals: MealSuggestion[];
}

interface AIPlannerScreenProps {
  onBack: () => void;
  lang: Language;
  userProfile: UserProfile;
  onApplyPlan: (calories: number, carbs: number, protein: number, fat: number) => void;
  onAddFoodLog: (
    name: string,
    brand: string,
    amount: number,
    calories: number,
    carbs: number,
    protein: number,
    fat: number,
    category: 'breakfast' | 'lunch' | 'dinner' | 'snacks'
  ) => void;
}

export default function AIPlannerScreen({
  onBack,
  lang,
  userProfile,
  onApplyPlan,
  onAddFoodLog
}: AIPlannerScreenProps) {
  // Input states
  const [goal, setGoal] = useState<string>('Muscle Hypertrophy / Gain Muscle');
  const [height, setHeight] = useState<number>(userProfile.heightCm || 175);
  const [weight, setWeight] = useState<number>(userProfile.weightKg || 72);
  const [age, setAge] = useState<number>(userProfile.age || 26);
  const [activityLevel, setActivityLevel] = useState<string>('Moderately Active');

  const getSuggestedFoodImage = (name: string, category: string): string => {
    const lower = name.toLowerCase();
    
    // Check key proteins
    if (lower.includes('salmon') || lower.includes('ត្រី') || lower.includes('fish')) {
      return '/src/assets/images/grilled_salmon_plate_1783133744992.jpg';
    }
    if (lower.includes('chicken') || lower.includes('មាន់') || lower.includes('poultry') || lower.includes('breast')) {
      return '/src/assets/images/grilled_chicken_1783133481732.jpg';
    }
    if (lower.includes('egg') || lower.includes('ស៊ុត') || lower.includes('scramble') || lower.includes('omelet')) {
      return '/src/assets/images/scrambled_eggs_1783133446838.jpg';
    }
    if (lower.includes('potato') || lower.includes('ដំឡូង') || lower.includes('rice') || lower.includes('បាយ') || lower.includes('carb')) {
      return '/src/assets/images/steamed_sweet_potato_1783133760634.jpg';
    }
    if (lower.includes('salad') || lower.includes('សាឡាត់') || lower.includes('vegetable') || lower.includes('បន្លែ')) {
      return '/src/assets/images/mixed_green_salad_1783133773401.jpg';
    }
    if (lower.includes('avocado') || lower.includes('toast') || lower.includes('នំបុ័ង') || lower.includes('bread')) {
      return '/src/assets/images/avocado_toast_1783133437060.jpg';
    }
    if (lower.includes('yogurt') || lower.includes('យ៉ាអួរ') || lower.includes('greek')) {
      return '/src/assets/images/greek_yogurt_1783133471480.jpg';
    }
    if (lower.includes('banana') || lower.includes('ចេក') || lower.includes('fruit') || lower.includes('ផ្លែឈើ')) {
      return '/src/assets/images/organic_banana_1783133491055.jpg';
    }
    if (lower.includes('shake') || lower.includes('protein') || lower.includes('whey')) {
      return '/src/assets/images/protein_shake_1783133457205.jpg';
    }
    if (lower.includes('milk') || lower.includes('ទឹកដោះគោ') || lower.includes('almond')) {
      return '/src/assets/images/almond_milk_1783127605778.jpg';
    }
    if (lower.includes('oat') || lower.includes('oatmeal') || lower.includes('berries') || lower.includes('អាហារពេលព្រឹក')) {
      return '/src/assets/images/oatmeal_berries_1783133427279.jpg';
    }

    // Default fallbacks by category
    if (category === 'breakfast') {
      return '/src/assets/images/oatmeal_berries_1783133427279.jpg';
    }
    if (category === 'lunch') {
      return '/src/assets/images/grilled_chicken_1783133481732.jpg';
    }
    if (category === 'dinner') {
      return '/src/assets/images/grilled_salmon_plate_1783133744992.jpg';
    }
    return '/src/assets/images/greek_yogurt_1783133471480.jpg'; // for snacks
  };

  // Request & Response States
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [applied, setApplied] = useState<boolean>(false);
  const [addedFoods, setAddedFoods] = useState<Record<string, boolean>>({});

  // Loading sequence steps
  const loadingMessages = lang === 'kh' ? [
    "ព័ត៌មាន AI កំពុងវិភាគសន្ទស្សន៍រាងកាយរបស់អ្នក...",
    "កំពុងគណនាអត្រាមេតាបូលីសមូលដ្ឋាន (BMR) និងសកម្មភាព...",
    "កំពុងកំណត់សមាមាត្រកាបូអ៊ីដ្រាត ប្រូតេអ៊ីន និងខ្លាញ់ដ៏ល្អបំផុត...",
    "កំពុងជ្រើសរើសអាហារសំបូរជីវជាតិ និងប្រូតេអ៊ីនខ្ពស់..."
  ] : [
    "Kinetic AI is analyzing your biometric profile...",
    "Calculating Basal Metabolic Rate (BMR) and Active Expenditure...",
    "Formulating optimal carbohydrate, protein, and fat macros...",
    "Selecting nutrient-dense food options for hypertrophic fuel..."
  ];

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep(prev => (prev + 1) % loadingMessages.length);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async () => {
    setLoading(true);
    setLoadingStep(0);
    setError(null);
    setGeneratedPlan(null);
    setApplied(false);
    setAddedFoods({});

    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal,
          height,
          weight,
          age,
          activityLevel,
          lang
        })
      });

      if (!response.ok) {
        throw new Error("Failed to contact the AI plan generator server.");
      }

      const data = await response.json();
      setGeneratedPlan(data);
    } catch (err: any) {
      console.error(err);
      setError(lang === 'kh' ? "មានកំហុសក្នុងការបង្កើតផែនការ។ សូមព្យាយាមម្ដងទៀត។" : "Failed to generate AI plan. Please check your network or try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (!generatedPlan) return;
    onApplyPlan(
      generatedPlan.dailyCalories,
      generatedPlan.carbsGoal,
      generatedPlan.proteinGoal,
      generatedPlan.fatGoal
    );
    setApplied(true);
  };

  const handleLogSingleFood = (food: FoodSuggestion, category: 'breakfast' | 'lunch' | 'dinner' | 'snacks', idx: number) => {
    const key = `${category}-${idx}`;
    if (addedFoods[key]) return;

    onAddFoodLog(
      food.name,
      food.brand,
      food.amount,
      food.calories,
      food.carbs,
      food.protein,
      food.fat,
      category
    );

    setAddedFoods(prev => ({ ...prev, [key]: true }));
  };

  const goalOptions = lang === 'kh' ? [
    { label: "ស្រកទម្ងន់ / ដុតខ្លាញ់", value: "Lose Weight / Burn Fat", icon: <TrendingDown className="w-4 h-4 text-red-400" /> },
    { label: "បង្កើនសាច់ដុំ / Hypertrophy", value: "Muscle Hypertrophy / Gain Muscle", icon: <Dumbbell className="w-4 h-4 text-[#76e2a1]" /> },
    { label: "រក្សាទម្ងន់ / ថែរាង", value: "Maintain Weight & Sculpt", icon: <Activity className="w-4 h-4 text-blue-400" /> },
    { label: "បង្កើនកម្លាំងអត្តពលកម្ម", value: "Athletic Performance & Power", icon: <Award className="w-4 h-4 text-yellow-400" /> }
  ] : [
    { label: "Lose Weight / Fat Burn", value: "Lose Weight / Burn Fat", icon: <TrendingDown className="w-4 h-4 text-red-400" /> },
    { label: "Gain Muscle / Hypertrophy", value: "Muscle Hypertrophy / Gain Muscle", icon: <Dumbbell className="w-4 h-4 text-[#76e2a1]" /> },
    { label: "Maintain & Tone Shape", value: "Maintain Weight & Sculpt", icon: <Activity className="w-4 h-4 text-blue-400" /> },
    { label: "Athletic Power / Endurance", value: "Athletic Performance & Power", icon: <Award className="w-4 h-4 text-yellow-400" /> }
  ];

  const activityOptions = lang === 'kh' ? [
    { label: "សកម្មភាពតិចតួច (ធ្វើការការិយាល័យ)", value: "Sedentary" },
    { label: "សកម្មភាពមធ្យម (ហាត់ប្រាណ ៣-៥ ដង/សប្តាហ៍)", value: "Moderately Active" },
    { label: "សកម្មភាពខ្លាំងក្លា (ហាត់ប្រាណរាល់ថ្ងៃ / អត្តពលិក)", value: "Highly Active" }
  ] : [
    { label: "Sedentary (Desk Job, low movement)", value: "Sedentary" },
    { label: "Moderately Active (Gym 3-5 times/week)", value: "Moderately Active" },
    { label: "Highly Active (Daily heavy training / Athlete)", value: "Highly Active" }
  ];

  return (
    <div id="ai-planner-screen" className="flex flex-col h-full bg-bg-main text-text-main overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-main/40 shrink-0">
        <button 
          onClick={onBack}
          className="p-1.5 -ml-1 rounded-lg hover:bg-bg-hover transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 text-text-muted" />
        </button>
        <div className="flex items-center space-x-1.5">
          <Brain className="w-4 h-4 text-[#76e2a1]" />
          <span className="text-xs font-bold text-text-main uppercase font-sans tracking-widest">
            {lang === 'kh' ? "ការរៀបចំផែនការ AI" : "AI Goal Planner"}
          </span>
        </div>
        <div className="w-8" /> {/* Balance spacer */}
      </div>

      {!generatedPlan && !loading && (
        <div className="p-4 space-y-4">
          {/* Welcome Info Card */}
          <div className="bg-bg-card border border-border-main rounded-2xl p-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-15">
              <Sparkles className="w-16 h-16 text-[#76e2a1]" />
            </div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-1.5 mb-1">
              <span>{lang === 'kh' ? "គ្រូបង្វឹកអាហារូបត្ថម្ភ AI" : "Kinetic AI Dietitian"}</span>
            </h3>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              {lang === 'kh' 
                ? "សូមវាយបញ្ចូលគោលដៅ និងជីវមាត្របច្ចុប្បន្នរបស់អ្នក។ AI របស់ Kinetic នឹងគណនាកាឡូរីប្រចាំថ្ងៃ ម៉ាក្រូយ៉ាងច្បាស់លាស់ និងរៀបចំគម្រោងអាហារដែលមានតុល្យភាពខ្ពស់។" 
                : "Input your primary goal and physical biometrics below. Our advanced athletic AI calculates personalized thermic targets and curates clean whole-food meal ideas."}
            </p>
          </div>

          {/* Goal selection */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              {lang === 'kh' ? "ជ្រើសរើសគោលដៅហាត់ប្រាណ" : "Select Your Fitness Goal"}
            </label>
            <div className="grid grid-cols-1 gap-1.5">
              {goalOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setGoal(opt.value)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all duration-150 ${
                    goal === opt.value
                      ? 'bg-[#76e2a1]/10 border-[#76e2a1] text-white font-semibold'
                      : 'bg-[#1a1d24] border-[#232731] text-gray-400 hover:border-gray-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    {opt.icon}
                    <span className="text-xs font-sans">{opt.label}</span>
                  </div>
                  {goal === opt.value && (
                    <div className="w-4 h-4 rounded-full bg-[#76e2a1] flex items-center justify-center text-[#111317]">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Biometrics Inputs Row */}
          <div className="grid grid-cols-3 gap-2.5">
            {/* Weight */}
            <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1 mb-1.5">
                <Scale className="w-3 h-3 text-[#76e2a1]" />
                <span>{lang === 'kh' ? "ទម្ងន់ (គីឡូ)" : "Weight (kg)"}</span>
              </span>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="bg-transparent text-white font-mono font-bold text-base outline-none w-full border-b border-[#232731] focus:border-[#76e2a1] pb-0.5"
              />
            </div>

            {/* Height */}
            <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1 mb-1.5">
                <Ruler className="w-3 h-3 text-[#76e2a1]" />
                <span>{lang === 'kh' ? "កម្ពស់ (សង់ទី)" : "Height (cm)"}</span>
              </span>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="bg-transparent text-white font-mono font-bold text-base outline-none w-full border-b border-[#232731] focus:border-[#76e2a1] pb-0.5"
              />
            </div>

            {/* Age */}
            <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1 mb-1.5">
                <Calendar className="w-3 h-3 text-[#76e2a1]" />
                <span>{lang === 'kh' ? "អាយុ (ឆ្នាំ)" : "Age (years)"}</span>
              </span>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="bg-transparent text-white font-mono font-bold text-base outline-none w-full border-b border-[#232731] focus:border-[#76e2a1] pb-0.5"
              />
            </div>
          </div>

          {/* Activity Level Selector */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              {lang === 'kh' ? "កម្រិតសកម្មភាពប្រចាំថ្ងៃ" : "Daily Activity level"}
            </label>
            <div className="space-y-1.5">
              {activityOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setActivityLevel(opt.value)}
                  className={`w-full p-2.5 rounded-xl border text-left text-xs font-sans flex items-center justify-between transition-all duration-150 ${
                    activityLevel === opt.value
                      ? 'bg-[#1a1d24] border-[#76e2a1] text-white font-medium'
                      : 'bg-[#1a1d24]/60 border-[#232731] text-gray-400 hover:text-white'
                  }`}
                >
                  <span>{opt.label}</span>
                  {activityLevel === opt.value && <div className="w-2 h-2 rounded-full bg-[#76e2a1]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Error notice */}
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/25 rounded-xl text-red-400 text-xs">
              {error}
            </div>
          )}

          {/* Action button */}
          <button
            onClick={handleGenerate}
            className="w-full py-3.5 mt-2 bg-[#76e2a1] text-[#111317] hover:bg-[#62cb8d] rounded-xl font-bold text-xs font-sans tracking-wider uppercase flex items-center justify-center space-x-2 shadow-lg transition-all"
          >
            <Brain className="w-4 h-4 stroke-[2.5]" />
            <span>{lang === 'kh' ? "បង្កើតផែនការដោយ AI" : "Generate Custom AI Plan"}</span>
          </button>
        </div>
      )}

      {/* Loading view */}
      {loading && (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6">
          <div className="relative w-20 h-20 flex items-center justify-center">
            {/* Pulsing ring */}
            <div className="absolute inset-0 border-4 border-[#76e2a1]/20 rounded-full animate-ping" />
            {/* Spinning gradient ring */}
            <div className="absolute inset-0 border-t-4 border-[#76e2a1] rounded-full animate-spin" />
            <Brain className="w-10 h-10 text-[#76e2a1] relative" />
          </div>
          <div className="space-y-2 max-w-xs">
            <h4 className="text-sm font-bold text-white">{lang === 'kh' ? "កំពុងគណនាផែនការ..." : "Generating Athletic Plan..."}</h4>
            <p className="text-xs text-gray-400 leading-relaxed min-h-[40px]">
              {loadingMessages[loadingStep]}
            </p>
          </div>
        </div>
      )}

      {/* Result State */}
      {generatedPlan && !loading && (
        <div className="flex-1 flex flex-col">
          {/* Top Result Card */}
          <div className="p-4 bg-gradient-to-b from-[#1a1d24] to-[#111317] border-b border-[#232731]">
            <div className="bg-[#111317]/80 border border-[#2d323e] rounded-2xl p-4 space-y-4">
              <div className="flex items-center space-x-2 text-[#76e2a1]">
                <Sparkles className="w-4 h-4 animate-bounce" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  {lang === 'kh' ? "ផែនការអាហាររបស់អ្នករួចរាល់ហើយ" : "Athletic Target Formulated!"}
                </span>
              </div>

              {/* Targets grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-3 text-center">
                  <span className="text-[9px] text-gray-400 uppercase block mb-1">{lang === 'kh' ? "គោលដៅកាឡូរី" : "Target Calories"}</span>
                  <span className="text-xl font-black text-white font-mono tracking-tight block">
                    {generatedPlan.dailyCalories} <span className="text-xs text-gray-500 font-normal">kcal</span>
                  </span>
                </div>
                <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-3 text-center flex flex-col justify-center">
                  <span className="text-[9px] text-gray-400 uppercase block mb-1">{lang === 'kh' ? "ប្រូតេអ៊ីន" : "Protein"}</span>
                  <span className="text-base font-bold text-[#76e2a1] font-mono tracking-tight block">
                    {generatedPlan.proteinGoal}g
                  </span>
                </div>
              </div>

              {/* Carbs & Fats bar */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-[#1a1d24]/60 border border-[#232731] rounded-xl p-2.5">
                  <span className="text-[9px] text-gray-400 block mb-0.5">{lang === 'kh' ? "កាបូអ៊ីដ្រាត" : "Carbohydrates"}</span>
                  <span className="text-sm font-bold text-white font-mono">{generatedPlan.carbsGoal}g</span>
                </div>
                <div className="bg-[#1a1d24]/60 border border-[#232731] rounded-xl p-2.5">
                  <span className="text-[9px] text-gray-400 block mb-0.5">{lang === 'kh' ? "ជាតិខ្លាញ់" : "Healthy Fats"}</span>
                  <span className="text-sm font-bold text-white font-mono">{generatedPlan.fatGoal}g</span>
                </div>
              </div>

              <p className="text-[11px] text-gray-400 italic leading-relaxed text-center">
                "{generatedPlan.explanation}"
              </p>

              {/* Action buttons */}
              <div className="pt-2">
                <button
                  onClick={handleApply}
                  disabled={applied}
                  className={`w-full py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase font-sans flex items-center justify-center space-x-2 transition-all duration-150 ${
                    applied 
                      ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400' 
                      : 'bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] font-extrabold shadow-md'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>
                    {applied 
                      ? (lang === 'kh' ? "បានអនុវត្តគម្រោងប្រចាំថ្ងៃរួចហើយ" : "Applied to Daily Goal!") 
                      : (lang === 'kh' ? "អនុវត្តគម្រោងកាឡូរីនេះ" : "Set this calorie plan as my goal")}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Generated Food Suggestions list */}
          <div className="p-4 space-y-4 pb-28">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1.5">
              <span>{lang === 'kh' ? "សំណើអាហារប្រចាំថ្ងៃ" : "Suggested Meal Plan"}</span>
            </h3>

            <div className="space-y-3.5">
              {generatedPlan.meals.map((meal) => (
                <div 
                  key={meal.category}
                  className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-3.5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-white capitalize flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#76e2a1]" />
                      <span>{meal.name}</span>
                    </span>
                    <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider px-2 py-0.5 rounded bg-[#232731]">
                      {meal.category}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {meal.foods.map((food, fIdx) => {
                      const loggedKey = `${meal.category}-${fIdx}`;
                      const isLogged = addedFoods[loggedKey];

                      return (
                        <div 
                          key={fIdx}
                          className="p-2.5 rounded-xl bg-[#111317]/60 border border-[#232731]/80 flex items-center justify-between space-x-3"
                        >
                          <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-[#111317] border border-[#232731]">
                            <img 
                              src={getSuggestedFoodImage(food.name, meal.category)} 
                              alt={food.name} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="text-xs font-bold text-white block truncate">{food.name}</span>
                            <span className="text-[10px] text-gray-400 block mt-0.5 font-sans">
                              {food.brand} • <span className="font-mono text-gray-300">{food.amount}g</span>
                            </span>
                            <div className="flex items-center space-x-2.5 mt-1 font-mono text-[9px] text-[#76e2a1]">
                              <span>{food.calories} kcal</span>
                              <span className="text-gray-600">|</span>
                              <span className="text-gray-400">P: {food.protein}g</span>
                              <span className="text-gray-600">|</span>
                              <span className="text-gray-400">C: {food.carbs}g</span>
                            </div>
                          </div>

                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleLogSingleFood(food, meal.category, fIdx)}
                            disabled={isLogged}
                            className={`p-2 rounded-lg shrink-0 transition-all ${
                              isLogged 
                                ? 'bg-emerald-500/15 text-emerald-400 cursor-default' 
                                : 'bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317]'
                            }`}
                            title={lang === 'kh' ? "កត់ត្រាអាហារនេះ" : "Log food item"}
                          >
                            {isLogged ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : <Plus className="w-3.5 h-3.5 stroke-[2.5]" />}
                          </motion.button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Back button */}
            <button
              onClick={() => setGeneratedPlan(null)}
              className="w-full py-2.5 bg-transparent border border-[#232731] hover:border-gray-700 text-gray-400 hover:text-white rounded-xl text-xs font-bold transition-all text-center uppercase"
            >
              {lang === 'kh' ? "កែសម្រួលព័ត៌មានឡើងវិញ" : "Edit Inputs & Generate New"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

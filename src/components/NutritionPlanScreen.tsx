/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Plus, Coffee, Utensils, Moon, Apple, ChevronLeft, ChevronRight, Brain, Sparkles } from 'lucide-react';
import { NutritionSummary, MealGoal, MealLog, Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface NutritionPlanScreenProps {
  nutrition: NutritionSummary;
  mealGoals: MealGoal[];
  mealLogs: MealLog[];
  onAddMealClick: (category: 'breakfast' | 'lunch' | 'dinner' | 'snacks') => void;
  onClearLogs: () => void;
  lang: Language;
  onOpenCoach: () => void;
  onOpenPlanner: () => void;
}

export default function NutritionPlanScreen({
  nutrition,
  mealGoals,
  mealLogs,
  onAddMealClick,
  onClearLogs,
  lang,
  onOpenCoach,
  onOpenPlanner
}: NutritionPlanScreenProps) {
  const t = TRANSLATIONS[lang];
  const remaining = Math.max(0, nutrition.goal - nutrition.intake + nutrition.burned);
  const intakePercent = Math.min(100, (nutrition.intake / nutrition.goal) * 100);

  // Group logs by category
  const getLogsByCategory = (cat: string) => mealLogs.filter(l => l.category === cat);

  const getMealIcon = (cat: string) => {
    switch (cat) {
      case 'breakfast': return <Coffee className="w-4 h-4 text-[#76e2a1]" />;
      case 'lunch': return <Utensils className="w-4 h-4 text-[#76e2a1]" />;
      case 'dinner': return <Moon className="w-4 h-4 text-[#76e2a1]" />;
      default: return <Apple className="w-4 h-4 text-[#76e2a1]" />;
    }
  };

  return (
    <div id="nutrition-plan-screen" className="flex flex-col h-full bg-bg-main text-text-main overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-main shrink-0">
        <span className="text-xs font-bold text-text-muted font-sans tracking-widest">{t.plan.toUpperCase()}</span>
        <div className="flex items-center space-x-1.5 bg-bg-card border border-border-main px-3 py-1 rounded-full">
          <ChevronLeft className="w-3.5 h-3.5 text-text-muted cursor-pointer hover:text-text-main" />
          <span className="text-[10px] font-bold text-text-main font-sans uppercase">{t.today}</span>
          <ChevronRight className="w-3.5 h-3.5 text-text-muted cursor-pointer hover:text-text-main" />
        </div>
        <button 
          onClick={onClearLogs}
          className="text-xs text-red-400 font-medium hover:underline focus:outline-none"
          title="Reset logging"
        >
          {t.clear}
        </button>
      </div>

      {/* Main Calories Ring & Summary */}
      <div className="px-4 pt-4 pb-2 shrink-0">
        <div className="bg-bg-card border border-border-main rounded-2xl p-4 relative overflow-hidden flex flex-col items-center">
          
          {/* Circular Progress Meter */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* Background SVG Circle */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle 
                cx="50" 
                cy="50" 
                r="40" 
                stroke="var(--brand-item-hover)" 
                strokeWidth="7" 
                fill="transparent" 
              />
              <motion.circle 
                cx="50" 
                cy="50" 
                r="40" 
                stroke="#76e2a1" 
                strokeWidth="7" 
                fill="transparent" 
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: 251.2 - (251.2 * intakePercent) / 100 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>

            {/* Inside Content */}
            <div className="absolute text-center">
              <span className="text-2xl font-bold text-text-main font-mono tracking-tight block">
                {remaining}
              </span>
              <span className="text-[9px] text-text-muted font-bold tracking-wider uppercase block">
                {t.remaining}
              </span>
            </div>
          </div>

          {/* Quick Stats: Intake and Burned */}
          <div className="w-full grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-border-main text-center">
            <div>
              <span className="text-[10px] text-text-muted block mb-0.5">{t.intake}</span>
              <span className="text-sm font-bold text-text-main font-mono">
                {nutrition.intake} <span className="text-[9px] text-text-muted font-normal">/ {nutrition.goal} kcal</span>
              </span>
            </div>
            <div>
              <span className="text-[10px] text-text-muted block mb-0.5">{t.burned}</span>
              <span className="text-sm font-bold text-text-main font-mono">
                {nutrition.burned} <span className="text-[9px] text-text-muted font-normal">kcal</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Meal Plan Generator Hook */}
      <div className="px-4 py-1.5 shrink-0">
        <button 
          onClick={onOpenPlanner}
          className="w-full p-3 bg-bg-card border border-border-main rounded-xl text-left flex items-start space-x-3 transition-all hover:border-[#76e2a1]/40"
        >
          <div className="w-8 h-8 rounded-lg bg-[#76e2a1]/10 flex items-center justify-center text-[#76e2a1] border border-[#76e2a1]/25">
            <Sparkles className="w-4 h-4 text-[#76e2a1] animate-pulse" />
          </div>
          <div className="flex-1">
            <span className="text-xs font-bold text-text-main flex items-center space-x-1.5">
              <span>{lang === 'kh' ? "បង្កើតគម្រោងអាហាររូបត្ថម្ភ AI" : "AI Calorie & Meal Planner"}</span>
              <span className="text-[8px] bg-[#76e2a1] text-[#111317] font-black px-1.5 py-0.5 rounded-full uppercase tracking-widest">AI</span>
            </span>
            <span className="text-[10px] text-text-muted block mt-0.5 leading-relaxed">
              {lang === 'kh' ? "គណនាកាឡូរីប្រចាំថ្ងៃ និងទទួលបានសំណើអាហារផ្ទាល់ខ្លួន" : "Generate custom daily targets and athletic meal templates with Gemini AI"}
            </span>
          </div>
        </button>
      </div>

      {/* AI Bot Coach Feedback Hook */}
      <div className="px-4 py-2 shrink-0">
        <button 
          onClick={onOpenCoach}
          className="w-full p-3 bg-bg-card border border-border-main rounded-xl text-left flex items-start space-x-3 transition-all hover:border-[#76e2a1]/40"
        >
          <div className="w-8 h-8 rounded-lg bg-[#76e2a1]/10 flex items-center justify-center text-[#76e2a1] border border-[#76e2a1]/25">
            <Brain className="w-4 h-4 animate-pulse" />
          </div>
          <div className="flex-1">
            <span className="text-xs font-bold text-[#76e2a1] flex items-center space-x-1.5">
              <span>{t.coachingFeedback}</span>
            </span>
            <span className="text-[10px] text-text-muted block mt-0.5 leading-relaxed">
              {t.coachingFeedbackDesc}
            </span>
          </div>
        </button>
      </div>

      {/* Macronutrients Progress Bars */}
      <div className="px-4 py-1 shrink-0">
        <div className="bg-bg-card border border-border-main rounded-xl p-3.5 space-y-2.5">
          {/* Carbs */}
          <div>
            <div className="flex justify-between text-[10px] mb-1">
              <span className="text-text-muted font-sans font-semibold">{t.carbs}</span>
              <span className="font-mono text-text-main font-bold">
                {Math.round(nutrition.carbsIntake)}g <span className="text-text-muted">/ {nutrition.carbsGoal}g</span>
              </span>
            </div>
            <div className="h-1.5 bg-bg-hover rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-[#76e2a1]" 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (nutrition.carbsIntake / nutrition.carbsGoal) * 100)}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </div>

          {/* Protein */}
          <div>
            <div className="flex justify-between text-[10px] mb-1">
              <span className="text-text-muted font-sans font-semibold">{t.protein}</span>
              <span className="font-mono text-text-main font-bold">
                {Math.round(nutrition.proteinIntake)}g <span className="text-text-muted">/ {nutrition.proteinGoal}g</span>
              </span>
            </div>
            <div className="h-1.5 bg-bg-hover rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-[#76e2a1]" 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (nutrition.proteinIntake / nutrition.proteinGoal) * 100)}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </div>

          {/* Fat */}
          <div>
            <div className="flex justify-between text-[10px] mb-1">
              <span className="text-text-muted font-sans font-semibold">{t.fat}</span>
              <span className="font-mono text-text-main font-bold">
                {Math.round(nutrition.fatIntake)}g <span className="text-text-muted">/ {nutrition.fatGoal}g</span>
              </span>
            </div>
            <div className="h-1.5 bg-bg-hover rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-[#76e2a1]" 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (nutrition.fatIntake / nutrition.fatGoal) * 100)}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Meals Grid Section */}
      <div className="px-4 pt-2 pb-24">
        <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">{t.addMeals}</h3>
        <div className="grid grid-cols-2 gap-2.5">
          {mealGoals.map((m) => {
            const logs = getLogsByCategory(m.category);
            const totalLogged = logs.reduce((sum, item) => sum + item.calories, 0);
            const currentTotal = m.intake + totalLogged;
            
            return (
              <div 
                key={m.category}
                id={`meal-card-${m.category}`}
                className="bg-bg-card border border-border-main rounded-xl p-3.5 flex flex-col justify-between hover:border-[#76e2a1]/30 transition-colors duration-150"
              >
                {/* Card Top Icon + Category */}
                <div className="flex items-center justify-between mb-2">
                  <div className="p-1.5 rounded bg-bg-hover">
                    {getMealIcon(m.category)}
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onAddMealClick(m.category)}
                    className="p-1 rounded bg-[#76e2a1] text-[#111317] hover:bg-[#62cb8d] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  </motion.button>
                </div>

                {/* Card Info */}
                <div>
                  <span className="text-xs font-bold text-text-main capitalize block mb-0.5">
                    {t[m.category] || m.name}
                  </span>
                  
                  {/* Progress Numbers */}
                  <div className="text-[10px] text-text-muted font-mono flex items-baseline space-x-0.5">
                    <span className="text-text-main font-extrabold">{currentTotal}</span>
                    <span className="text-text-muted">/{m.goal} kcal</span>
                  </div>

                  {/* Individual food item logs shown nested inside card for high feedback */}
                  {logs.length > 0 && (
                    <div className="mt-2 pt-1.5 border-t border-border-main space-y-1">
                      {logs.map((log) => (
                        <div key={log.id} className="flex justify-between items-center text-[9px] text-text-muted font-sans">
                          <span className="truncate max-w-[65px]">{log.name}</span>
                          <span className="font-mono text-[#76e2a1]">+{log.calories}k</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

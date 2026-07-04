/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Play, CheckCircle, Calendar, Lock, ChevronRight, Sparkles, Brain } from 'lucide-react';
import { WorkoutSession, Language } from '../types';
import { WEEK_DAYS } from '../data';
import { TRANSLATIONS } from '../translations';

interface WorkoutScreenProps {
  session: WorkoutSession;
  onStartWorkout: () => void;
  onStartLiveWorkout: () => void;
  onSelectDay: (day: number) => void;
  selectedDay: number;
  lang: Language;
  onOpenCoach: () => void;
}

export default function WorkoutScreen({
  session,
  onStartWorkout,
  onStartLiveWorkout,
  onSelectDay,
  selectedDay,
  lang,
  onOpenCoach
}: WorkoutScreenProps) {
  const t = TRANSLATIONS[lang];
  
  // Count exercises completed
  const totalExercises = session.exercises.length;
  const completedExercises = session.exercises.filter(e => e.completed).length;
  const progressPercent = totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0;

  return (
    <div id="workout-screen" className="flex flex-col h-full bg-[#111317] text-white overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f222a] shrink-0">
        <span className="text-xs font-bold text-gray-400 font-sans tracking-widest">{t.workout.toUpperCase()}</span>
        <div className="flex items-center space-x-1 bg-[#1a1d24] border border-[#232731] px-3 py-1 rounded-full">
          <Calendar className="w-3.5 h-3.5 text-[#76e2a1]" />
          <span className="text-xs font-bold text-white font-sans uppercase">WEEK 1</span>
        </div>
      </div>

      {/* Elite Roadmap Section */}
      <div className="px-4 pt-4 pb-1 shrink-0">
        <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-4">
          <h2 className="text-base font-extrabold tracking-tight text-white mb-1.5 font-sans">
            {t.eliteRoadmap}
          </h2>
          <p className="text-[10px] text-gray-400 font-sans leading-relaxed mb-4">
            {t.roadmapDesc}
          </p>

          {/* Week Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-[10px] font-bold font-sans text-gray-300">{t.progress}</span>
              <span className="text-xs font-bold font-mono text-[#76e2a1]">{progressPercent}%</span>
            </div>
            <div className="h-2 bg-[#232731] rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-[#76e2a1]" 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </div>

          {/* Day Checklist Circles */}
          <div className="grid grid-cols-6 gap-1.5">
            {WEEK_DAYS.map((day, idx) => {
              const dayNum = idx + 1;
              const isSelected = selectedDay === dayNum;
              const isCompleted = dayNum === 1 && session.completed; // dynamic check
              
              return (
                <button
                  key={day.label}
                  onClick={() => onSelectDay(dayNum)}
                  className={`border rounded-xl p-2 text-center flex flex-col justify-between transition-all duration-150 ${
                    isSelected 
                      ? 'bg-[#76e2a1] border-[#76e2a1] text-[#111317]' 
                      : 'bg-[#15181e] border-[#232731] hover:border-[#76e2a1]/40 text-white'
                  }`}
                >
                  <span className={`text-[9px] font-bold font-mono block ${isSelected ? 'text-[#111317]/85' : 'text-gray-500'}`}>
                    {day.label}
                  </span>
                  
                  {isCompleted ? (
                    <div className="flex justify-center my-1.5">
                      <CheckCircle className={`w-3.5 h-3.5 ${isSelected ? 'text-[#111317]' : 'text-[#76e2a1]'}`} />
                    </div>
                  ) : (
                    <span className="text-[9px] font-bold font-sans tracking-wide block my-1.5 uppercase">
                      {lang === 'en' ? day.name : "ហាត់"}
                    </span>
                  )}
                  
                  <div className="flex justify-center">
                    <div className={`w-1 h-1 rounded-full ${isCompleted ? 'bg-[#76e2a1]' : isSelected ? 'bg-[#111317]' : 'bg-transparent'}`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Bot Coach Feedback Hook */}
      <div className="px-4 py-1 shrink-0">
        <button 
          onClick={onOpenCoach}
          className="w-full p-3 bg-gradient-to-r from-[#1a1d24] to-[#21252e] hover:to-[#272c37] border border-[#2d323e] hover:border-[#76e2a1]/40 rounded-xl text-left flex items-start space-x-3 transition-all"
        >
          <div className="w-8 h-8 rounded-lg bg-[#76e2a1]/10 flex items-center justify-center text-[#76e2a1] border border-[#76e2a1]/25">
            <Brain className="w-4 h-4 animate-pulse" />
          </div>
          <div className="flex-1">
            <span className="text-xs font-bold text-[#76e2a1] flex items-center space-x-1.5">
              <span>{t.coachingFeedback}</span>
            </span>
            <span className="text-[10px] text-gray-400 block mt-0.5 leading-relaxed">
              {t.coachingFeedbackDesc}
            </span>
          </div>
        </button>
      </div>

      {/* Current Session Panel */}
      <div className="px-4 py-2 flex-1 pb-24">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t.currentSession}</h3>
        
        {selectedDay === 1 ? (
          <div>
            {/* Featured Live Session Card (Screenshot 3 Mockup) */}
            <div className="mb-4 relative rounded-2xl overflow-hidden border border-amber-500/20 bg-gradient-to-r from-[#1a1d24] to-[#111317]">
              <div className="relative w-full h-36">
                <img 
                  src="/src/assets/images/decline_dumbbell_press_1783130475706.jpg" 
                  alt="Full Body Live Player" 
                  className="w-full h-full object-cover opacity-50"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-[#111317]/55 to-transparent" />
                
                {/* Premium Badge */}
                <div className="absolute top-3 left-3 bg-amber-400/15 border border-amber-400/35 rounded px-2 py-0.5 text-[8px] font-bold text-amber-400 font-mono flex items-center space-x-1">
                  <Sparkles className="w-2.5 h-2.5 animate-pulse" />
                  <span>PREMIUM LIVE PLAYER</span>
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                  <div>
                    <h4 className="text-sm font-black font-sans text-white uppercase tracking-tight">
                      {lang === 'en' ? 'Full Body Workout' : 'លំហាត់ប្រាណពេញរាងកាយ'}
                    </h4>
                    <p className="text-[10px] text-amber-400 font-sans mt-0.5 font-extrabold flex items-center space-x-2">
                      <span>🔥 345 Kcal</span>
                      <span>•</span>
                      <span>⏱️ 20 Min</span>
                    </p>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStartLiveWorkout}
                    className="px-3 py-1.5 rounded-full bg-amber-400 text-[#111317] text-[10px] font-black font-sans flex items-center space-x-1 tracking-wider shadow-lg shadow-amber-400/15 uppercase"
                  >
                    <Play className="w-2.5 h-2.5 fill-current" />
                    <span>{lang === 'en' ? 'START LIVE' : 'ចាប់ផ្តើម'}</span>
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Day 1 Card */}
            <div className="relative rounded-2xl overflow-hidden border border-[#232731]">
              <div className="relative w-full h-36">
                <img 
                  src="/src/assets/images/chest_workout_1783127622268.jpg" 
                  alt="Chest workout Bench Press" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-[#111317]/40 to-transparent" />
                
                {/* Info Overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-[#76e2a1] text-[#111317] text-[8px] font-extrabold font-mono uppercase tracking-wider block w-fit mb-1">
                      Day 1
                    </span>
                    <h4 className="text-base font-bold font-sans text-white">Day 1 - Chest</h4>
                    <p className="text-[10px] text-gray-300 font-sans mt-0.5">
                      {totalExercises} {lang === 'en' ? 'Exercises' : 'លំហាត់ប្រាណ'} • 45 min
                    </p>
                  </div>
                  
                  <motion.button
                    id="btn-play-workout"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStartWorkout}
                    className="p-3 rounded-full bg-[#76e2a1] text-[#111317] shadow-lg shadow-[#76e2a1]/25 hover:bg-[#62cb8d]"
                  >
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Micro Exercises List for Chest Workout */}
            <div className="mt-3 space-y-2">
              {session.exercises.map((ex, index) => (
                <div 
                  key={ex.id}
                  onClick={onStartWorkout}
                  className="bg-[#1a1d24] border border-[#232731] hover:border-[#76e2a1]/30 transition-all rounded-xl p-3 flex items-center justify-between cursor-pointer animate-fade-in"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-7 h-7 rounded-lg bg-[#232731] flex items-center justify-center text-[#76e2a1] font-mono font-bold text-xs">
                      {index + 1}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white font-sans">{ex.name}</h5>
                      <p className="text-[10px] text-gray-400 font-sans mt-0.5">
                        {ex.sets.length} {lang === 'en' ? 'sets' : 'សិត'} • {ex.sets[0]?.reps || '12-15'} {lang === 'en' ? 'reps' : 'ដង'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-1.5">
                    {ex.completed ? (
                      <span className="px-2 py-0.5 rounded bg-[#76e2a1]/10 text-[#76e2a1] text-[9px] font-bold flex items-center space-x-1 border border-[#76e2a1]/15">
                        <CheckCircle className="w-2.5 h-2.5 text-[#76e2a1]" />
                        <span>Completed</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-gray-500">
                        {ex.sets[0]?.weight || '—'} kg
                      </span>
                    )}
                    <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Locked Days */
          <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-6 text-center flex flex-col items-center justify-center">
            <div className="p-3.5 rounded-full bg-[#232731] text-gray-500 mb-2.5">
              <Lock className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-white mb-1">Day {selectedDay} Workout is Locked</h4>
            <p className="text-[11px] text-gray-400 max-w-xs leading-relaxed">
              {t.lockedDesc}
            </p>
            <button 
              onClick={() => onSelectDay(1)}
              className="mt-3.5 px-3 py-1.5 rounded-lg bg-[#232731] hover:bg-[#2d323e] text-[#76e2a1] text-[10px] font-bold transition-colors"
            >
              {t.backToDay1}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

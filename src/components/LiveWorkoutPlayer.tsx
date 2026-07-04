/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Play, 
  Pause, 
  Flame, 
  Clock, 
  Sparkles, 
  RotateCcw, 
  ChevronRight, 
  Trophy, 
  Activity, 
  CheckCircle,
  HelpCircle,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Language } from '../types';

interface LiveWorkoutPlayerProps {
  onBack: () => void;
  lang: Language;
  onLogWorkout: (calories: number, durationMinutes: number) => void;
}

interface WorkoutExercise {
  id: string;
  name: string;
  nameKh: string;
  durationSeconds: number;
  kcal: number;
  image: string;
  tip: string;
  tipKh: string;
}

const LIVE_EXERCISES: WorkoutExercise[] = [
  {
    id: 'e1',
    name: "Bending to the sides",
    nameKh: "ពត់ដងខ្លួនទៅឆ្វេងស្តាំ",
    durationSeconds: 95, // 1:35
    kcal: 25,
    image: '/src/assets/images/cable_pec_flys_1783130488632.jpg',
    tip: "Keep hips locked and bend entirely from the torso. Don't rush the stretch.",
    tipKh: "រក្សាត្រគាកឱ្យនឹង ហើយពត់ខ្លួនចេញពីដងខ្លួនផ្នែកខាងលើ។ កុំធ្វើលឿនពេក។"
  },
  {
    id: 'e2',
    name: "Jump squats",
    nameKh: "លោតអង្គុយចោងហោង",
    durationSeconds: 95, // 1:35
    kcal: 45,
    image: '/src/assets/images/chest_workout_1783127622268.jpg',
    tip: "Land softly on your mid-foot and immediately roll back into your squat.",
    tipKh: "ចុះចតថ្នមៗដោយប្រើបាតជើងផ្នែកកណ្តាល ហើយបន្ទាបខ្លួនចុះភ្លាមៗ។"
  },
  {
    id: 'e3',
    name: "Plank with leg raises",
    nameKh: "ទប់ខ្លួនលើកជើងឡើងលើ",
    durationSeconds: 95, // 1:35
    kcal: 35,
    image: '/src/assets/images/decline_dumbbell_press_1783130475706.jpg',
    tip: "Maintain a perfectly flat back. Do not let your lower back sag as you lift your leg.",
    tipKh: "រក្សាខ្នងឱ្យត្រង់ស្មើ។ កុំឱ្យស្រុតចង្កេះចុះក្រោមនៅពេលលើកជើងឡើង។"
  },
  {
    id: 'e4',
    name: "High Knees Sprint",
    nameKh: "រត់លើកជង្គង់ខ្ពស់",
    durationSeconds: 60, // 1:00
    kcal: 40,
    image: '/src/assets/images/incline_dumbbell_press_1783130460472.jpg',
    tip: "Pump your arms and drive your knees as high as your hips for maximum fat burning.",
    tipKh: "វាយដៃរបស់អ្នក ហើយលើកជង្គង់ឡើងឱ្យខ្ពស់ស្មើត្រគាក ដើម្បីដុតខ្លាញ់ល្អបំផុត។"
  },
  {
    id: 'e5',
    name: "Dumbbell Pullover Form",
    nameKh: "ទាញដុំដែកទៅក្រោយក្បាល",
    durationSeconds: 90, // 1:30
    kcal: 30,
    image: '/src/assets/images/dumbbell_pullover_1783130501807.jpg',
    tip: "Keep core locked and feel the deep stretch across your latissimus and upper chest fibers.",
    tipKh: "កន្ត្រាក់ពោះឱ្យជាប់ ហើយទទួលអារម្មណ៍យឺតសាច់ដុំខ្នង និងទ្រូងផ្នែកខាងលើ។"
  }
];

export default function LiveWorkoutPlayer({ onBack, lang, onLogWorkout }: LiveWorkoutPlayerProps) {
  const [playerState, setPlayerState] = useState<'intro' | 'playing' | 'completed'>('intro');
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [timeRemaining, setTimeRemaining] = useState<number>(LIVE_EXERCISES[0].durationSeconds);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  
  // Total stats calculated
  const totalKcal = LIVE_EXERCISES.reduce((sum, ex) => sum + ex.kcal, 0); // 175 Kcal
  const totalDuration = LIVE_EXERCISES.reduce((sum, ex) => sum + ex.durationSeconds, 0); // ~7.25 minutes

  const currentExercise = LIVE_EXERCISES[activeIdx];
  const nextExercise = activeIdx < LIVE_EXERCISES.length - 1 ? LIVE_EXERCISES[activeIdx + 1] : null;

  // Active Timer Tick Effect
  useEffect(() => {
    if (playerState !== 'playing' || !isPlaying) return;

    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          // Play a virtual transition beep
          if (soundEnabled) {
            try {
              const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
              const osc = audioCtx.createOscillator();
              const gain = audioCtx.createGain();
              osc.connect(gain);
              gain.connect(audioCtx.destination);
              osc.type = 'sine';
              osc.frequency.setValueAtTime(880, audioCtx.currentTime); // high A note
              gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
              osc.start();
              osc.stop(audioCtx.currentTime + 0.15);
            } catch (e) {
              // audio context blocked or unsupported
            }
          }

          // Go to next or finish
          if (activeIdx < LIVE_EXERCISES.length - 1) {
            const nextIdx = activeIdx + 1;
            setActiveIdx(nextIdx);
            return LIVE_EXERCISES[nextIdx].durationSeconds;
          } else {
            setIsPlaying(false);
            setPlayerState('completed');
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [playerState, isPlaying, activeIdx, soundEnabled]);

  const handleStartWorkout = () => {
    setActiveIdx(0);
    setTimeRemaining(LIVE_EXERCISES[0].durationSeconds);
    setIsPlaying(true);
    setPlayerState('playing');
  };

  const handleNext = () => {
    if (activeIdx < LIVE_EXERCISES.length - 1) {
      const nIdx = activeIdx + 1;
      setActiveIdx(nIdx);
      setTimeRemaining(LIVE_EXERCISES[nIdx].durationSeconds);
    } else {
      setPlayerState('completed');
    }
  };

  const handlePrev = () => {
    if (activeIdx > 0) {
      const pIdx = activeIdx - 1;
      setActiveIdx(pIdx);
      setTimeRemaining(LIVE_EXERCISES[pIdx].durationSeconds);
    } else {
      // restart current
      setTimeRemaining(currentExercise.durationSeconds);
    }
  };

  const formatMMSS = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Completion calculation for progress bar
  const exercisesCompletedCount = activeIdx;
  const currentProgressPercent = Math.round(
    ((exercisesCompletedCount + (currentExercise.durationSeconds - timeRemaining) / currentExercise.durationSeconds) / LIVE_EXERCISES.length) * 100
  );

  return (
    <div className="flex flex-col h-full bg-[#111317] text-white overflow-y-auto relative font-sans">
      
      {/* VIEW 1: INTRO DETAILS SCREEN (Matching Image 3 Middle & Right) */}
      {playerState === 'intro' && (
        <div className="flex flex-col h-full justify-between pb-4">
          
          {/* Hero background stretching */}
          <div className="relative h-[250px] shrink-0">
            <img 
              src="/src/assets/images/chest_workout_1783127622268.jpg" 
              alt="Full body stretching" 
              className="w-full h-full object-cover opacity-85"
              referrerPolicy="no-referrer"
            />
            {/* Dark premium vignette mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-[#111317]/50 to-black/30" />
            
            {/* Header overlay */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <button 
                onClick={onBack}
                className="p-2 rounded-xl bg-black/50 backdrop-blur border border-white/10 text-white hover:bg-black/75 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="bg-[#76e2a1]/15 border border-[#76e2a1]/35 px-2.5 py-1 rounded-full text-[9px] font-bold text-[#76e2a1] tracking-wider uppercase">
                {lang === 'en' ? 'PREMIUM LIVE SESSION' : 'វគ្គហាត់ផ្ទាល់ពិសេស'}
              </div>
            </div>

            {/* Title specs */}
            <div className="absolute bottom-4 left-4 right-4">
              <h2 className="text-xl font-extrabold text-white tracking-tight leading-tight uppercase">
                {lang === 'en' ? 'Full Body Workout' : 'លំហាត់ប្រាណពេញរាងកាយ'}
              </h2>
              <div className="flex items-center space-x-3 mt-2">
                <div className="flex items-center space-x-1 bg-[#1a1d24]/90 px-2 py-0.5 rounded text-[9.5px] font-bold font-mono text-amber-400 border border-amber-400/20">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  <span>{totalKcal} Kcal</span>
                </div>
                <div className="flex items-center space-x-1 bg-[#1a1d24]/90 px-2 py-0.5 rounded text-[9.5px] font-bold font-mono text-[#76e2a1] border border-[#76e2a1]/20">
                  <Clock className="w-3.5 h-3.5" />
                  <span>20 Min</span>
                </div>
              </div>
            </div>
          </div>

          {/* Start Workout Action Button */}
          <div className="px-4 py-3 shrink-0">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleStartWorkout}
              className="w-full py-3 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] font-sans font-black rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-[#76e2a1]/15 transition-all text-xs"
            >
              <span className="w-5 h-5 rounded-full bg-[#111317] flex items-center justify-center text-[#76e2a1]">
                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              </span>
              <span>{lang === 'en' ? 'START WORKOUT' : 'ចាប់ផ្តើមលំហាត់ប្រាណ'}</span>
            </motion.button>
          </div>

          {/* Exercises Schedule list (Round 1 & Round 2) */}
          <div className="flex-1 px-4 py-2 overflow-y-auto">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                {lang === 'en' ? 'Round 1 • Exercises' : 'ជុំទី១ • បញ្ជីលំហាត់ប្រាណ'}
              </span>
              <span className="text-[9px] text-[#76e2a1] font-mono font-bold">
                {LIVE_EXERCISES.length} movements
              </span>
            </div>

            <div className="space-y-2.5">
              {LIVE_EXERCISES.map((ex, idx) => (
                <div 
                  key={ex.id}
                  onClick={() => {
                    setActiveIdx(idx);
                    setTimeRemaining(ex.durationSeconds);
                    setIsPlaying(true);
                    setPlayerState('playing');
                  }}
                  className="bg-[#1a1d24] border border-[#232731] hover:border-[#76e2a1]/40 rounded-xl p-3 flex items-center justify-between cursor-pointer transition-all active:scale-[0.99]"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 relative bg-[#0c0e12]">
                      <img 
                        src={ex.image} 
                        alt={ex.name} 
                        className="w-full h-full object-cover opacity-80"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/10" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[11px] font-bold text-white font-sans truncate">
                        {lang === 'en' ? ex.name : ex.nameKh}
                      </h4>
                      <span className="text-[9px] text-gray-400 font-mono block mt-0.5 flex items-center space-x-2">
                        <span>⏱️ {formatMMSS(ex.durationSeconds)}</span>
                        <span>•</span>
                        <span className="text-[#76e2a1]">🔥 {ex.kcal} Kcal</span>
                      </span>
                    </div>
                  </div>

                  <button className="w-6.5 h-6.5 rounded-full bg-[#111317] border border-gray-800 hover:border-[#76e2a1] text-[#76e2a1] flex items-center justify-center transition-colors">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Round 2 teaser */}
            <div className="mt-5 border-t border-[#232731]/50 pt-4 pb-2">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
                {lang === 'en' ? 'Round 2 • Advanced Burpee Core' : 'ជុំទី២ • កម្រិតខ្ពស់ដុតខ្លាញ់ខ្លាំង'}
              </span>
              <div className="mt-2.5 p-3 rounded-xl bg-[#1a1d24]/40 border border-[#232731]/30 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gray-800/40 border border-gray-700/50 flex items-center justify-center text-gray-500">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 block">3 Extra Cardio Challenges</span>
                    <span className="text-[8px] text-gray-600 block">Requires subscription or level 5 strength score</span>
                  </div>
                </div>
                <span className="text-[8.5px] font-bold px-1.5 py-0.5 bg-amber-400/10 border border-amber-400/25 text-amber-400 rounded font-mono uppercase">
                  LOCKED
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: ACTIVE PLAYING / TIMER TRAINING SCREEN (Matching Image 3 Left) */}
      {playerState === 'playing' && currentExercise && (
        <div className="flex flex-col h-full justify-between pb-6 select-none relative">
          
          {/* Large image container */}
          <div className="relative h-[320px] shrink-0">
            <img 
              src={currentExercise.image} 
              alt={currentExercise.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            
            {/* Cinematic black radial vignette gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-black/60" />
            <div className="absolute inset-0 bg-black/15" />

            {/* Top Navigation */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
              <button 
                onClick={() => setPlayerState('intro')}
                className="p-2.5 rounded-xl bg-black/60 backdrop-blur border border-white/10 text-white hover:bg-black/85 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-2 rounded-xl bg-black/60 backdrop-blur border border-white/10 text-[#76e2a1]"
                >
                  {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-gray-400" />}
                </button>
                <span className="px-3 py-1.5 bg-black/60 backdrop-blur border border-white/10 rounded-xl text-[9px] font-bold text-[#76e2a1] tracking-wider font-mono">
                  EXERCISE {activeIdx + 1} OF {LIVE_EXERCISES.length}
                </span>
              </div>
            </div>

            {/* Next exercise teaser overlay top-right */}
            {nextExercise && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                className="absolute top-18 right-4 bg-black/75 backdrop-blur-md border border-[#76e2a1]/25 p-2 rounded-xl flex items-center space-x-2 z-20 text-left hover:border-[#76e2a1] transition-all"
              >
                <div className="w-7 h-7 rounded bg-gray-800 overflow-hidden shrink-0 relative">
                  <img src={nextExercise.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <span className="text-[7.5px] text-gray-500 block uppercase font-mono tracking-widest font-bold">NEXT UP</span>
                  <span className="text-[8.5px] font-bold text-white block truncate max-w-[90px] font-sans">
                    {lang === 'en' ? nextExercise.name : nextExercise.nameKh}
                  </span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#76e2a1]" />
              </motion.button>
            )}

            {/* Big Countdown Timer Circle & Timer */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
              <div className="relative w-40 h-40 flex items-center justify-center bg-black/45 rounded-full backdrop-blur-sm border border-white/5 shadow-2xl">
                
                {/* SVG Progress Ring */}
                <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="72"
                    stroke="#232731"
                    strokeWidth="4"
                    fill="transparent"
                  />
                  <motion.circle
                    cx="80"
                    cy="80"
                    r="72"
                    stroke="#76e2a1"
                    strokeWidth="5.5"
                    fill="transparent"
                    strokeDasharray={452}
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ 
                      strokeDashoffset: (timeRemaining / currentExercise.durationSeconds) * 452 
                    }}
                    transition={{ duration: 0.8, ease: "linear" }}
                  />
                </svg>

                {/* Big MM:SS text */}
                <div className="text-center z-10">
                  <motion.h1 
                    key={timeRemaining}
                    initial={{ scale: 0.92, opacity: 0.85 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-3xl font-black font-mono tracking-tight text-white leading-none"
                  >
                    {formatMMSS(timeRemaining)}
                  </motion.h1>
                  <p className="text-[8.5px] font-bold text-gray-400 uppercase tracking-widest font-mono mt-1.5 block">
                    {isPlaying ? (lang === 'en' ? 'ACTIVE TICK' : 'កំពុងហាត់') : (lang === 'en' ? 'PAUSED' : 'បានផ្អាក')}
                  </p>
                </div>

                {/* Pulsating heart-rate bio indicator */}
                <div className="absolute -bottom-1 flex items-center space-x-1.5 bg-[#1a1d24]/90 border border-[#76e2a1]/25 px-2.5 py-0.8 rounded-full text-[8.5px] font-mono text-[#76e2a1]">
                  <Activity className="w-3.5 h-3.5 animate-pulse text-red-500" />
                  <span className="font-bold">142 BPM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Percent & Title info panel */}
          <div className="px-4 pt-4 shrink-0">
            <div className="text-center mb-3">
              <h3 className="text-base font-black font-sans text-white tracking-tight leading-tight">
                {lang === 'en' ? currentExercise.name : currentExercise.nameKh}
              </h3>
              <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-bold">
                {lang === 'en' ? 'Chest & Core Target' : 'ដៅលើសាច់ដុំទ្រូង និងក្បាលពោះ'}
              </p>
            </div>

            {/* Workout general progress bar */}
            <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-3">
              <div className="flex justify-between items-baseline mb-1.5">
                <span className="text-[8.5px] font-bold text-gray-500 uppercase tracking-wider font-mono">
                  {lang === 'en' ? 'SESSION TIMELINE PROGRESS' : 'វឌ្ឍនភាពការហាត់សរុប'}
                </span>
                <span className="text-xs font-bold font-mono text-[#76e2a1]">{currentProgressPercent}%</span>
              </div>
              <div className="h-2 bg-[#232731] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#76e2a1] to-[#5cd38c]" 
                  style={{ width: `${currentProgressPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[8px] text-gray-500 font-mono mt-1 font-bold">
                <span>{exercisesCompletedCount} done</span>
                <span>{LIVE_EXERCISES.length - exercisesCompletedCount} pending</span>
              </div>
            </div>
          </div>

          {/* Contextual form coaching tips */}
          <div className="px-4 py-1 flex-1 flex flex-col justify-center">
            <div className="bg-[#1e1c18] border border-amber-500/15 rounded-xl p-3 flex items-start space-x-2.5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9.5px] font-bold text-amber-400 block uppercase font-sans tracking-wide">
                  {lang === 'en' ? "Coach Form Tip" : "គន្លឹះគ្រូបង្វឹក"}
                </span>
                <p className="text-[10px] text-gray-300 font-sans mt-0.5 leading-relaxed">
                  {lang === 'en' ? currentExercise.tip : currentExercise.tipKh}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Player Controllers (Image 3 Left Controls) */}
          <div className="px-4 pt-2 pb-2 shrink-0">
            <div className="flex items-center justify-center space-x-6">
              
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-[#1a1d24] border border-[#232731] hover:border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-all active:scale-95"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {/* Pause/Play circular capsule in the middle (Lime circle) */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 rounded-full bg-[#76e2a1] text-[#111317] flex items-center justify-center shadow-lg shadow-[#76e2a1]/20 hover:bg-[#62cb8d] transition-colors"
              >
                {isPlaying ? <Pause className="w-7 h-7 stroke-[2.5]" /> : <Play className="w-7 h-7 stroke-[2.5] fill-current ml-1" />}
              </motion.button>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-[#1a1d24] border border-[#232731] hover:border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-all active:scale-95"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: COMPLETED SUCCESS CELEBRATION */}
      {playerState === 'completed' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50 bg-[#111317] flex flex-col items-center justify-center p-6 text-center"
        >
          {/* Neon blob background */}
          <div className="absolute top-1/4 w-80 h-80 bg-[#76e2a1]/10 rounded-full blur-3xl -z-10" />

          <motion.div
            initial={{ scale: 0.85, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: "spring", damping: 15 }}
            className="w-full max-w-sm flex flex-col items-center"
          >
            {/* Pulsing Trophy Icon */}
            <div className="w-16 h-16 rounded-[22px] bg-[#76e2a1]/15 border border-[#76e2a1]/30 flex items-center justify-center text-[#76e2a1] mb-6 animate-bounce">
              <Trophy className="w-8 h-8" />
            </div>

            <h2 className="text-xl font-black font-sans tracking-tight text-white uppercase mb-2">
              {lang === 'en' ? 'Superb! Session Completed' : 'អស្ចារ្យណាស់! បញ្ចប់ការហាត់ជោគជ័យ'}
            </h2>
            <p className="text-[11px] text-gray-400 font-sans max-w-xs leading-relaxed mb-6">
              {lang === 'en' 
                ? 'Your cardiovascular core stats have been locked and integrated into your daily energy formula.' 
                : 'ទិន្នន័យនៃការហាត់របស់អ្នកត្រូវបានរក្សាទុក និងបញ្ចូលទៅក្នុងរូបមន្តថាមពលប្រចាំថ្ងៃរួចរាល់។'}
            </p>

            {/* Achievements Stats block */}
            <div className="grid grid-cols-2 gap-3 w-full mb-8">
              <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-4 text-center">
                <Flame className="w-5 h-5 text-[#76e2a1] mx-auto mb-1.5" />
                <span className="text-[9.5px] text-gray-400 font-sans block uppercase font-bold">ENERGY BURNED</span>
                <span className="text-sm font-black font-mono text-white mt-1 block">
                  {totalKcal} <span className="text-[10px] text-gray-500 font-normal">kcal</span>
                </span>
              </div>

              <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-4 text-center">
                <Clock className="w-5 h-5 text-[#76e2a1] mx-auto mb-1.5" />
                <span className="text-[9.5px] text-gray-400 font-sans block uppercase font-bold">DURATION SPEED</span>
                <span className="text-sm font-black font-mono text-white mt-1 block">
                  {Math.round(totalDuration / 60)} <span className="text-[10px] text-gray-500 font-normal">mins</span>
                </span>
              </div>
            </div>

            {/* Action buttons to Save and Close */}
            <div className="flex flex-col space-y-3 w-full">
              <button
                onClick={() => {
                  onLogWorkout(totalKcal, Math.round(totalDuration / 60));
                }}
                className="w-full py-3.5 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] rounded-xl font-sans font-black text-xs tracking-wider transition-all shadow-lg shadow-[#76e2a1]/15"
              >
                {lang === 'en' ? 'SAVE & LOG WORKOUT' : 'រក្សាទុក និងកត់ត្រាការហាត់'}
              </button>

              <button
                onClick={onBack}
                className="py-2 text-[11px] text-gray-500 hover:text-white font-bold transition-all"
              >
                {lang === 'en' ? 'Cancel' : 'បោះបង់'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

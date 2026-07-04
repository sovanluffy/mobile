/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, MoreVertical, Play, Pause, FastForward, Check, Trophy, Flame, TrendingUp, Sparkles, ChevronDown, ChevronUp, Plus, Maximize, X, Video, Camera, Activity, Eye } from 'lucide-react';
import { WorkoutSession, Exercise, Language } from '../types';
import { TRANSLATIONS } from '../translations';
import AddExerciseModal from './AddExerciseModal';

// High-definition photorealistic real-athlete step demonstration images & guidelines for all 5 chest exercises
const EXERCISE_TUTORIALS: Record<string, {
  name: string;
  nameKh: string;
  chapters: {
    id: string;
    label: string;
    labelKh: string;
    time: string;
    desc: string;
    descKh: string;
    image: string;
  }[];
}> = {
  bench: {
    name: "Bench Press - Bars",
    nameKh: "រុញទ្រូងផ្តេក - របារដងវែង",
    chapters: [
      {
        id: "incline",
        label: "📐 Angle",
        labelKh: "📐 មុំកៅអី",
        time: "0:00",
        desc: "Maintain a 15–30 degree incline bench. Keeps barbell path aligned exactly over upper chest rotators.",
        descKh: "រក្សាមុំកៅអីផ្អៀងពី ១៥ ទៅ ៣០ ដឺក្រេ ដើម្បីឱ្យទម្ងន់ធ្លាក់ចំសាច់ដុំទ្រូងផ្នែកខាងលើបានល្អបំផុត។",
        image: "/src/assets/images/bench_press_angle_1783130124104.jpg"
      },
      {
        id: "elbows",
        label: "💪 Elbows",
        labelKh: "💪 មុំកែងដៃ",
        time: "0:50",
        desc: "Keep elbows tucked at roughly 45 degrees. Prevents flaring out to 90 degrees, shielding rotator cuffs.",
        descKh: "រក្សាមុំកែងដៃប្រហែល ៤៥ ដឺក្រេធៀបនឹងដងខ្លួន។ មិនត្រូវបើកស្មាខ្លាំងពេកដើម្បីការពារការរបួសសន្លាក់ឡើយ។",
        image: "/src/assets/images/bench_press_elbows_1783130136766.jpg"
      },
      {
        id: "feet",
        label: "🦶 Feet",
        labelKh: "🦶 បាតជើង",
        time: "1:40",
        desc: "Drive heels firmly into the platform. Connects core power to upper-body leverage for maximum pressing force.",
        descKh: "សង្កត់កែងជើងឱ្យជាប់នឹងឥដ្ឋឱ្យណែនល្អ។ ការផ្ដល់កម្លាំងពីបាតជើងជួយបង្កើនកម្លាំងរុញ និងលំនឹងរាងកាយ។",
        image: "/src/assets/images/bench_press_feet_1783130149700.jpg"
      }
    ]
  },
  incline: {
    name: "Incline Press - Dumbbell",
    nameKh: "រុញទ្រូងផ្អៀងឡើង - ដុំដែកគូ",
    chapters: [
      {
        id: "angle",
        label: "📐 Incline",
        labelKh: "📐 ផ្អៀងឡើង",
        time: "0:00",
        desc: "Set bench to 30 degrees. Push dumbbells straight up from upper chest, keeping wrists stacked over elbows.",
        descKh: "កំណត់កៅអីទៅ ៣០ ដឺក្រេ។ រុញដុំដែកឡើងលើឱ្យត្រង់ពីទ្រូងផ្នែកខាងលើ ដោយរក្សាកដៃឱ្យត្រង់ពីលើកែងដៃ។",
        image: "/src/assets/images/incline_dumbbell_press_1783130460472.jpg"
      },
      {
        id: "grip",
        label: "✊ Grip Strength",
        labelKh: "✊ ការក្តាប់",
        time: "0:50",
        desc: "Squeeze the grips hard to maximize neural drive. Keep dumbbells parallel or slightly angled inward.",
        descKh: "ក្តាប់ដុំដែកឱ្យណែនដើម្បីបង្កើនកម្លាំងសាច់ដុំ។ រក្សាដុំដែកឱ្យស្របគ្នា ឬផ្អៀងចូលក្នុងបន្តិច។",
        image: "/src/assets/images/incline_dumbbell_press_1783130460472.jpg"
      },
      {
        id: "depth",
        label: "⬇️ Deep Stretch",
        labelKh: "⬇️ ការយឺតសាច់ដុំ",
        time: "1:40",
        desc: "Lower dumbbells until they are level with your upper chest to achieve a full muscle-building stretch.",
        descKh: "ទម្លាក់ដុំដែកចុះក្រោមរហូតដល់ស្មើនឹងទ្រូងផ្នែកខាងលើ ដើម្បីទទួលបានការយឺតសាច់ដុំពេញលេញ។",
        image: "/src/assets/images/incline_dumbbell_press_1783130460472.jpg"
      }
    ]
  },
  decline: {
    name: "Decline Press - Dumbbell",
    nameKh: "រុញទ្រូងផ្អៀងចុះ - ដុំដែកគូ",
    chapters: [
      {
        id: "position",
        label: "📐 Decline Angle",
        labelKh: "📐 ផ្អៀងចុះ",
        time: "0:00",
        desc: "Secure feet under the roller pads on a 15-30 degree decline bench to target lower chest fibers.",
        descKh: "ដាក់ជើងឱ្យជាប់ក្រោមរបារទប់លើកៅអីផ្អៀងចុះ ១៥-៣០ ដឺក្រេ ដើម្បីផ្តោតលើសាច់ដុំទ្រូងផ្នែកខាងក្រោម។",
        image: "/src/assets/images/decline_dumbbell_press_1783130475706.jpg"
      },
      {
        id: "press",
        label: "💪 Lower Press",
        labelKh: "💪 រុញទ្រូងក្រោម",
        time: "0:50",
        desc: "Press dumbbells in a controlled vertical line. Avoid hitting dumbbells together at the top of the lift.",
        descKh: "រុញដុំដែកឡើងលើតាមបន្ទាត់ត្រង់។ ចៀសវាងការប៉ះទង្គិចដុំដែកចូលគ្នានៅផ្នែកខាងលើបង្អស់។",
        image: "/src/assets/images/decline_dumbbell_press_1783130475706.jpg"
      },
      {
        id: "stretch",
        label: "🧘 Safety Range",
        labelKh: "🧘 ដែនសុវត្ថិភាព",
        time: "1:40",
        desc: "Lower dumbbells smoothly. Stop at chest level to avoid placing excessive strain on the shoulder joints.",
        descKh: "ទម្លាក់ដុំដែកចុះក្រោមដោយស្ងប់ស្ងាត់។ ឈប់ត្រឹមកម្រិតទ្រូងដើម្បីចៀសវាងការសង្កត់ខ្លាំងលើសន្លាក់ស្មា។",
        image: "/src/assets/images/decline_dumbbell_press_1783130475706.jpg"
      }
    ]
  },
  cable: {
    name: "Cable Pec Flys",
    nameKh: "ហែកទ្រូងខ្សែរ៉ត - ឈរ",
    chapters: [
      {
        id: "stance",
        label: "🦶 Split Stance",
        labelKh: "🦶 ជំហរឈរ",
        time: "0:00",
        desc: "Stand in a solid split stance with core braced. Keep a slight bend in your elbows throughout.",
        descKh: "ឈរជំហរជំហានមួយទៅមុខដោយរឹងមាំ និងកន្ត្រាក់ពោះ។ រក្សាការពត់កែងដៃបន្តិចជានិច្ច។",
        image: "/src/assets/images/cable_pec_flys_1783130488632.jpg"
      },
      {
        id: "squeeze",
        label: "🤗 Squeeze Peak",
        labelKh: "🤗 ចំណុចកន្ត្រាក់",
        time: "0:50",
        desc: "Bring hands together in a wide hugging motion. Squeeze chest muscles intensely at the center.",
        descKh: "នាំដៃទាំងពីរមកជួបគ្នាក្នុងចលនាឱបធំទូលាយ។ ညှិតសាច់ដុំទ្រូងឱ្យខ្លាំងនៅចំណុចកណ្តាល។",
        image: "/src/assets/images/cable_pec_flys_1783130488632.jpg"
      },
      {
        id: "stretch",
        label: "🦅 Cable Stretch",
        labelKh: "🦅 ការយឺតខ្សែ",
        time: "1:40",
        desc: "Control the weight back slowly, feeling a deep stretch across the chest fibers. Keep shoulders down.",
        descKh: "គ្រប់គ្រងទម្ងន់ត្រឡប់ទៅវិញយឺតៗ ដោយមានអារម្មណ៍ថាយឺតទ្រូងពេញលេញ។ រក្សាស្មាចុះក្រោម។",
        image: "/src/assets/images/cable_pec_flys_1783130488632.jpg"
      }
    ]
  },
  pullover: {
    name: "Dumbbell Pullover",
    nameKh: "ទាញដុំដែកទៅក្រោយក្បាល",
    chapters: [
      {
        id: "bridge",
        label: "🧘 Bench Bridge",
        labelKh: "🧘 ការទ្រខ្លួន",
        time: "0:00",
        desc: "Lie perpendicular to the bench with upper back supported. Maintain a solid, active hip bridge.",
        descKh: "គេងទទឹងកៅអីដោយឱ្យខ្នងផ្នែកខាងលើទ្រាប់ជាប់។ រក្សាលំនឹងត្រគាកឱ្យរឹងមាំ និងខ្ពស់។",
        image: "/src/assets/images/dumbbell_pullover_1783130501807.jpg"
      },
      {
        id: "stretch",
        label: "⬇️ Deep Overhead",
        labelKh: "⬇️ យឺតទៅក្រោយ",
        time: "0:50",
        desc: "Lower dumbbell behind your head in a controlled arc. Keep a slight bend in your arms for joint safety.",
        descKh: "ទម្លាក់ដុំដែកទៅក្រោយក្បាលយឺតៗតាមធ្នូ។ រក្សាការពត់ដៃបន្តិចដើម្បីសុវត្ថិភាពសន្លាក់។",
        image: "/src/assets/images/dumbbell_pullover_1783130501807.jpg"
      },
      {
        id: "pull",
        label: "⬆️ Pull Drive",
        labelKh: "⬆️ កម្លាំងទាញ",
        time: "1:40",
        desc: "Pull the weight back over your chest using your chest and lats. Stop when the dumbbell is over your eyes.",
        descKh: "ទាញទម្ងន់ត្រឡប់មកលើទ្រូងវិញដោយប្រើសាច់ដុំទ្រូង និងខ្នងស្លាប។ ឈប់នៅពេលដុំដែកនៅចំពីលើភ្នែក។",
        image: "/src/assets/images/dumbbell_pullover_1783130501807.jpg"
      }
    ]
  }
};

const getExerciseImage = (name: string): string => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('incline')) return "/src/assets/images/incline_dumbbell_press_1783130460472.jpg";
  if (lowerName.includes('decline')) return "/src/assets/images/decline_dumbbell_press_1783130475706.jpg";
  if (lowerName.includes('cable') || lowerName.includes('fly')) return "/src/assets/images/cable_pec_flys_1783130488632.jpg";
  if (lowerName.includes('pullover')) return "/src/assets/images/dumbbell_pullover_1783130501807.jpg";
  return "/src/assets/images/bench_press_angle_1783130124104.jpg";
};

interface ChestDetailsScreenProps {
  session: WorkoutSession;
  onBack: () => void;
  onToggleSet: (exerciseId: string, setIndex: number) => void;
  onFinishWorkout: () => void;
  onAddExercise: (newExercise: Exercise) => void;
  lang: Language;
}

export default function ChestDetailsScreen({
  session,
  onBack,
  onToggleSet,
  onFinishWorkout,
  onAddExercise,
  lang
}: ChestDetailsScreenProps) {
  const t = TRANSLATIONS[lang];
  const [expandedExercise, setExpandedExercise] = useState<string | null>("ex-1");
  const [showCelebration, setShowCelebration] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeVideoModal, setActiveVideoModal] = useState(false);

  // Dynamic Interactive Tutorial States to avoid long boring videos
  const [selectedTutorialKey, setSelectedTutorialKey] = useState<'bench' | 'incline' | 'decline' | 'cable' | 'pullover'>('bench');
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoSpeed, setVideoSpeed] = useState<number>(1.5); // Default to 1.5x speed so it is less boring!
  const [videoTime, setVideoTime] = useState<number>(42);
  const [videoChapter, setVideoChapter] = useState<string>('incline');
  const [playerMode, setPlayerMode] = useState<'real' | 'analyzer'>('real');

  // Sync videoChapter to selected tutorial on change
  useEffect(() => {
    const currentTutorial = EXERCISE_TUTORIALS[selectedTutorialKey];
    if (currentTutorial && currentTutorial.chapters.length > 0) {
      setVideoChapter(currentTutorial.chapters[0].id);
      setVideoTime(0);
    }
  }, [selectedTutorialKey]);

  // Smoothly oscillating value between 0 (fully extended arms) and 1 (barbell on chest)
  const [barProgress, setBarProgress] = useState<number>(0);

  // Real-time animation tick for smooth human-joint bending & pressing representation
  useEffect(() => {
    if (!activeVideoModal || !videoPlaying) return;
    let start: number | null = null;
    let frameId: number;

    const tick = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const duration = 2400 / videoSpeed; // duration of full rep in ms
      const p = (elapsed % duration) / duration;
      // Smooth sine wave oscillation for fluid biological lifting paths
      const value = (Math.sin(p * Math.PI * 2 - Math.PI / 2) + 1) / 2;
      setBarProgress(value);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [activeVideoModal, videoPlaying, videoSpeed]);

  // Video looping / timeline simulation effect
  useEffect(() => {
    if (!activeVideoModal || !videoPlaying) return;
    const interval = setInterval(() => {
      setVideoTime(prev => {
        const next = prev + 1;
        // loop back at 2:30 (150 seconds)
        if (next >= 150) {
          return 0;
        }
        
        // Auto update chapter based on time mark (0-50: chapter 0, 50-100: chapter 1, 100+: chapter 2)
        const currentTutorial = EXERCISE_TUTORIALS[selectedTutorialKey];
        if (currentTutorial && currentTutorial.chapters.length >= 3) {
          if (next < 50 && videoChapter !== currentTutorial.chapters[0].id) {
            setVideoChapter(currentTutorial.chapters[0].id);
          } else if (next >= 50 && next < 100 && videoChapter !== currentTutorial.chapters[1].id) {
            setVideoChapter(currentTutorial.chapters[1].id);
          } else if (next >= 100 && videoChapter !== currentTutorial.chapters[2].id) {
            setVideoChapter(currentTutorial.chapters[2].id);
          }
        }

        return next;
      });
    }, Math.max(100, 1000 / videoSpeed));

    return () => clearInterval(interval);
  }, [activeVideoModal, videoPlaying, videoSpeed, videoChapter, selectedTutorialKey]);

  const handleChapterSelect = (chapterId: string) => {
    setVideoChapter(chapterId);
    const currentTutorial = EXERCISE_TUTORIALS[selectedTutorialKey];
    if (currentTutorial) {
      const idx = currentTutorial.chapters.findIndex(c => c.id === chapterId);
      if (idx === 0) setVideoTime(0);
      else if (idx === 1) setVideoTime(50);
      else if (idx === 2) setVideoTime(100);
    }
  };

  const formatVideoTime = (secondsTotal: number) => {
    const mins = Math.floor(secondsTotal / 60);
    const secs = Math.floor(secondsTotal % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Calculate overall sets statistics
  let totalSets = 0;
  let completedSets = 0;
  session.exercises.forEach(ex => {
    ex.sets.forEach(set => {
      totalSets++;
      if (set.completed) completedSets++;
    });
  });

  const completionPercent = totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;

  const handleFinish = () => {
    setShowCelebration(true);
  };

  const confirmFinish = () => {
    setShowCelebration(false);
    onFinishWorkout();
  };

  return (
    <div id="chest-details-screen" className="flex flex-col h-full bg-[#111317] text-white overflow-y-auto relative">
      
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f222a] shrink-0">
        <button 
          id="btn-back-workout"
          onClick={onBack}
          className="p-1.5 rounded-lg bg-[#1a1d24] text-gray-400 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-sans font-medium text-xs tracking-tight text-white uppercase">{t.currentSession}</span>
        <button className="p-1.5 rounded-lg text-gray-400 hover:text-white transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Hero Video/Image mock */}
      <div className="px-4 pt-4 pb-1 shrink-0">
        <div className="relative w-full h-36 rounded-xl overflow-hidden group border border-[#232731]">
          <img 
            src="/src/assets/images/chest_workout_1783127622268.jpg" 
            alt="Chest Training Video" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveVideoModal(true)}
              className="w-11 h-11 rounded-full bg-[#76e2a1]/95 text-[#111317] flex items-center justify-center shadow-lg shadow-[#76e2a1]/25"
            >
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </motion.button>
            <span className="text-[10px] text-gray-300 font-bold tracking-wider mt-2 bg-black/40 px-2 py-0.5 rounded backdrop-blur">
              {t.playVideo}
            </span>
          </div>
          <div className="absolute bottom-2 left-2 bg-[#111317]/85 backdrop-blur-md border border-[#232731] px-2 py-0.5 rounded text-[8px] font-bold text-gray-300">
            {t.exerciseVideo}: Proper Bench Angle
          </div>
        </div>
      </div>

      {/* Main Focus progress bar */}
      <div className="px-4 py-1 shrink-0">
        <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-3.5">
          <div className="flex justify-between items-baseline mb-1.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{lang === 'en' ? 'Chest Exercises Log' : 'ការកត់ត្រាលំហាត់ទ្រូង'}</span>
            <span className="text-xs font-bold font-mono text-[#76e2a1]">{completionPercent}%</span>
          </div>
          <div className="h-2 bg-[#232731] rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#76e2a1]" 
              initial={{ width: 0 }}
              animate={{ width: `${completionPercent}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-gray-500 mt-1.5 font-mono font-bold">
            <span>{completedSets} sets done</span>
            <span>{totalSets} sets total</span>
          </div>
        </div>
      </div>

      {/* Interactive Add Exercise Shortcut */}
      <div className="px-4 py-1.5 shrink-0">
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="w-full py-3 bg-[#1e222b] hover:bg-[#232731] border border-[#2d323e] rounded-xl text-xs font-sans text-white font-bold flex items-center justify-center space-x-1.5 transition-colors"
        >
          <Plus className="w-4 h-4 text-[#76e2a1]" />
          <span>{t.addNewExerciseBtn}</span>
        </button>
      </div>

      {/* Detailed Exercises Set Logging */}
      <div className="px-4 py-2 flex-1 pb-24 space-y-2.5">
        {session.exercises.map((ex, exIdx) => {
          const isExpanded = expandedExercise === ex.id;
          const completedCount = ex.sets.filter(s => s.completed).length;
          
          return (
            <div 
              key={ex.id}
              className={`bg-[#1a1d24] border rounded-xl overflow-hidden transition-colors ${
                isExpanded ? 'border-[#76e2a1]/25' : 'border-[#232731]'
              }`}
            >
              {/* Exercise Header */}
              <div 
                onClick={() => setExpandedExercise(isExpanded ? null : ex.id)}
                className="p-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-[#1e222a]/50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-[#232731] shrink-0 border border-gray-800">
                    <img 
                      src={getExerciseImage(ex.name)} 
                      alt={ex.name} 
                      className="w-full h-full object-cover opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center text-[8px] font-black font-mono shadow-md ${
                      completedCount === ex.sets.length 
                        ? 'bg-[#76e2a1] text-[#111317]' 
                        : 'bg-[#111317]/85 backdrop-blur-xs text-white border border-white/10'
                    }`}>
                      {completedCount === ex.sets.length ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : exIdx + 1}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-sans">{ex.name}</h4>
                    <div className="flex items-center space-x-1.5 mt-0.5">
                      <p className="text-[10px] text-gray-400 font-sans">
                        {completedCount} of {ex.sets.length} sets logged
                      </p>
                      <span className="text-[8px] text-gray-600 font-mono">•</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // prevent collapsing/expanding row
                          let key: 'bench' | 'incline' | 'decline' | 'cable' | 'pullover' = 'bench';
                          const lowerName = ex.name.toLowerCase();
                          if (lowerName.includes('incline')) key = 'incline';
                          else if (lowerName.includes('decline')) key = 'decline';
                          else if (lowerName.includes('cable') || lowerName.includes('fly')) key = 'cable';
                          else if (lowerName.includes('pullover')) key = 'pullover';
                          
                          setSelectedTutorialKey(key);
                          setActiveVideoModal(true);
                        }}
                        className="flex items-center space-x-0.5 px-1 py-0.2 bg-[#76e2a1]/10 border border-[#76e2a1]/30 hover:bg-[#76e2a1]/20 rounded text-[8px] font-bold text-[#76e2a1] transition-colors"
                      >
                        <Video className="w-2 h-2" />
                        <span>{lang === 'en' ? 'Watch Demo' : 'មើលការណែនាំ'}</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] font-bold text-gray-500 font-mono bg-black/20 px-1.5 py-0.5 rounded">
                    {ex.target}
                  </span>
                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-gray-400" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
                </div>
              </div>

              {/* Expandable Sets Panel */}
              {isExpanded && (
                <div className="bg-[#15181e] border-t border-[#232731] px-3.5 py-2.5 divide-y divide-[#232731]/30">
                  {/* Premium Coaching Shortcut */}
                  <div className="mb-2 bg-gradient-to-r from-[#1a1d24] to-[#232731] border border-[#76e2a1]/15 rounded-lg p-2 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6.5 h-6.5 rounded bg-[#76e2a1]/10 flex items-center justify-center text-[#76e2a1]">
                        <Camera className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-white block">
                          {lang === 'en' ? 'Real Athlete & Bio-Analysis' : 'រូបភាពអត្តពលិកពិត និងវិភាគចលនា'}
                        </span>
                        <span className="text-[7.5px] text-gray-400 block">
                          {lang === 'en' ? 'View alignment, range of motion & joints' : 'ពិនិត្យមុំសន្លាក់ កែងដៃ លំនឹង និងចលនាសាច់ដុំ'}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        let key: 'bench' | 'incline' | 'decline' | 'cable' | 'pullover' = 'bench';
                        const lowerName = ex.name.toLowerCase();
                        if (lowerName.includes('incline')) key = 'incline';
                        else if (lowerName.includes('decline')) key = 'decline';
                        else if (lowerName.includes('cable') || lowerName.includes('fly')) key = 'cable';
                        else if (lowerName.includes('pullover')) key = 'pullover';
                        
                        setSelectedTutorialKey(key);
                        setActiveVideoModal(true);
                      }}
                      className="px-2 py-0.5 bg-[#76e2a1] text-[#111317] font-bold text-[8.5px] rounded hover:bg-[#62cb8d] transition-colors"
                    >
                      {lang === 'en' ? 'OPEN' : 'បើក'}
                    </button>
                  </div>

                  <div className="grid grid-cols-4 text-[9px] font-bold text-gray-500 uppercase pb-1.5 tracking-wider font-mono pt-1">
                    <span className="text-center">Set</span>
                    <span className="text-center">Reps</span>
                    <span className="text-center">Weight</span>
                    <span className="text-right pr-2">Done</span>
                  </div>

                  {ex.sets.map((set, setIdx) => (
                    <div 
                      key={setIdx} 
                      className={`grid grid-cols-4 py-2 items-center transition-colors ${
                        set.completed ? 'bg-[#76e2a1]/2 text-white' : 'text-gray-300'
                      }`}
                    >
                      {/* Set Number */}
                      <span className="text-center font-mono font-bold text-[10px] text-gray-400">
                        {setIdx + 1}
                      </span>

                      {/* Reps */}
                      <span className="text-center font-mono font-bold text-xs">
                        {set.reps}
                      </span>

                      {/* Weight */}
                      <span className="text-center font-mono font-bold text-xs text-[#76e2a1]">
                        {set.weight} <span className="text-[8px] font-normal text-gray-500">kg</span>
                      </span>

                      {/* Interactive completion toggle */}
                      <div className="flex justify-end pr-2">
                        <button
                          onClick={() => onToggleSet(ex.id, setIdx)}
                          className={`w-5.5 h-5.5 rounded-md flex items-center justify-center border transition-all duration-100 ${
                            set.completed 
                              ? 'bg-[#76e2a1] border-[#76e2a1] text-[#111317]' 
                              : 'border-gray-600 hover:border-[#76e2a1] text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Persistent Log Workout Button at Bottom */}
      <div className="p-4 border-t border-[#1f222a] bg-[#111317] shrink-0">
        <motion.button
          id="btn-log-workout"
          whileTap={{ scale: 0.98 }}
          onClick={handleFinish}
          className="w-full py-3.5 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] font-bold font-sans rounded-full flex items-center justify-center space-x-2 shadow-lg shadow-[#76e2a1]/10 transition-colors"
        >
          <Trophy className="w-4 h-4" />
          <span>{t.finishSession}</span>
        </motion.button>
      </div>

      {/* Add Exercise Modal bottom-sheet */}
      <AnimatePresence>
        {isAddModalOpen && (
          <AddExerciseModal 
            isOpen={isAddModalOpen}
            onClose={() => setIsAddModalOpen(false)}
            onAddExercise={onAddExercise}
            lang={lang}
          />
        )}
      </AnimatePresence>

      {/* Embedded Video Player Tutorial Modal */}
      <AnimatePresence>
        {activeVideoModal && (
          (() => {
            const currentTutorial = EXERCISE_TUTORIALS[selectedTutorialKey];
            const activeChapterObj = currentTutorial?.chapters.find(c => c.id === videoChapter) || currentTutorial?.chapters[0];
            const activeImageUrl = activeChapterObj?.image;

            return (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 bg-[#000]/95 flex flex-col items-center justify-center p-4 text-center"
              >
                {/* Modal Body */}
                <div className="w-full max-w-sm bg-[#16191f] border border-[#232731] rounded-2xl p-4 relative flex flex-col">
                  <button 
                    onClick={() => setActiveVideoModal(false)}
                    className="absolute top-3 right-3 p-1.5 rounded-lg bg-[#232731] text-gray-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="flex items-center space-x-2 text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 text-left">
                    <Video className="w-4 h-4 text-[#76e2a1]" />
                    <span>
                      {currentTutorial ? (lang === 'en' ? currentTutorial.name : currentTutorial.nameKh) : t.exerciseVideo}
                    </span>
                  </div>

                  {/* Playful prompt for boring videos */}
                  <div className="mb-3 p-2.5 bg-[#1b1c18] border border-amber-500/20 rounded-xl text-left flex items-start space-x-2">
                    <FastForward className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <div className="text-[10px] text-amber-300 leading-tight">
                      <span className="font-bold">
                        {lang === 'en' ? 'Too slow & boring?' : 'វីដេអូយូរពេកមែនទេ?'}
                      </span>{' '}
                      {lang === 'en' 
                        ? 'Skip boring reps! Jump directly to key chapters or boost speed to 3x turbo!' 
                        : 'រំលងការហាត់ដដែលៗ! ចុចជំពូកសំខាន់ៗភ្លាមៗ ឬបង្កើនល្បឿនរហូតដល់ 3x!'}
                    </div>
                  </div>

                  {/* Player Mode Tab Selector */}
                  <div className="flex bg-[#111317] p-1 rounded-xl border border-gray-800 mb-2 justify-between items-center">
                    <span className="text-[10px] text-gray-400 font-bold pl-2 uppercase tracking-wider font-mono">
                      {lang === 'en' ? 'COACH VIEW' : 'របៀបមើល'}
                    </span>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => setPlayerMode('real')}
                        className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center space-x-1 ${
                          playerMode === 'real'
                            ? 'bg-[#76e2a1] text-[#111317] shadow-md'
                            : 'text-gray-400 hover:text-white hover:bg-gray-800'
                        }`}
                      >
                        <Camera className="w-3 h-3" />
                        <span>{lang === 'en' ? 'Real Athlete' : 'អត្តពលិកពិត'}</span>
                      </button>
                      <button
                        onClick={() => setPlayerMode('analyzer')}
                        className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center space-x-1 ${
                          playerMode === 'analyzer'
                            ? 'bg-[#76e2a1] text-[#111317] shadow-md'
                            : 'text-gray-400 hover:text-white hover:bg-gray-800'
                        }`}
                      >
                        <Activity className="w-3 h-3" />
                        <span>{lang === 'en' ? 'Bio-Analyzer' : 'វិភាគឆ្អឹង'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Simulated Interactive Video Player with Athlete Motion */}
                  <div className="w-full h-36 bg-[#0c0e12] rounded-xl border border-gray-800 flex flex-col items-center justify-center relative overflow-hidden mb-2">
                    
                    {/* Real Athlete Camera Mode (Photorealistic Demonstration) */}
                    {playerMode === 'real' && activeImageUrl && (
                      <>
                        <motion.img
                          key={videoChapter}
                          src={activeImageUrl}
                          alt="Real Athlete Demonstration"
                          className="absolute inset-0 w-full h-full object-cover"
                          initial={{ scale: 1.05, opacity: 0 }}
                          animate={{ 
                            scale: videoPlaying ? [1, 1.03, 1] : 1.02,
                            opacity: 0.85 
                          }}
                          transition={{ 
                            scale: {
                              repeat: Infinity,
                              duration: 4,
                              ease: "easeInOut"
                            },
                            opacity: { duration: 0.3 }
                          }}
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Science Grid overlay */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle,_transparent_30%,_rgba(0,0,0,0.5))] pointer-events-none" />

                        {/* Camera Corner Brackets */}
                        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#76e2a1]" />
                        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#76e2a1]" />
                        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#76e2a1]" />
                        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#76e2a1]" />

                        {/* RED REC blinker */}
                        <div className="absolute top-2 right-2 flex items-center space-x-1.5 bg-black/75 px-1.5 py-0.5 rounded text-[8px] font-mono tracking-widest text-red-500 font-bold">
                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                          <span>{videoPlaying ? 'REC' : 'PAUSE'}</span>
                        </div>

                        {/* Dynamic Biomechanical HUD overlay tags */}
                        {activeChapterObj && (
                          <motion.div
                            key={`hud-${selectedTutorialKey}-${videoChapter}`}
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.7 }}
                            className="absolute"
                            style={{ left: '50%', top: '45%', transform: 'translate(-50%, -50%)' }}
                          >
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 border border-dashed border-[#76e2a1] rounded-full flex items-center justify-center animate-spin" style={{ animationDuration: '8s' }} />
                              <div className="w-2 h-2 bg-[#76e2a1] rounded-full absolute" style={{ top: '12px', left: '12px' }} />
                              <div className="bg-black/90 border border-[#76e2a1]/40 rounded-lg px-2 py-1 mt-1.5 text-center text-[7.5px] font-mono shadow-md whitespace-nowrap">
                                <span className="text-gray-400 block uppercase">
                                  {lang === 'en' ? (activeChapterObj.label.includes(' ') ? activeChapterObj.label.split(' ')[1] : activeChapterObj.label) : activeChapterObj.labelKh}
                                </span>
                                <span className="text-[#76e2a1] font-bold">OPTIMIZED FORM</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </>
                    )}

                    {/* Kinetic Analyzer Mode (Original SVG Interactive Motion) */}
                    {playerMode === 'analyzer' && (
                      (() => {
                        const currentY = 34 + barProgress * 34;

                        if (selectedTutorialKey === 'bench') {
                          // Joints coordinates mapping
                          const leftShoulderX = 94;
                          const leftShoulderY = 74;
                          const leftHandX = 94;
                          const leftHandY = currentY;

                          // Left elbow flares outwards to the left as bar goes down
                          const leftElbowX = 81 - barProgress * 11;
                          const leftElbowY = 55 + barProgress * 18;

                          const rightShoulderX = 114;
                          const rightShoulderY = 74;
                          const rightHandX = 114;
                          const rightHandY = currentY;

                          // Right elbow flares outwards to the right as bar goes down
                          const rightElbowX = 127 + barProgress * 11;
                          const rightElbowY = 55 + barProgress * 18;

                          // Highlights based on chapters
                          const isInclineFocus = videoChapter === 'incline';
                          const isElbowsFocus = videoChapter === 'elbows';
                          const isFeetFocus = videoChapter === 'feet';

                          return (
                            <svg viewBox="0 0 200 120" className="w-full h-full absolute inset-0 select-none pointer-events-none">
                              {/* Bench Frame background */}
                              <line x1={70} y1={80} x2={70} y2={108} stroke="#1f222a" strokeWidth={4} strokeLinecap="round" />
                              <line x1={134} y1={80} x2={134} y2={108} stroke="#1f222a" strokeWidth={4} strokeLinecap="round" />
                              <rect x={55} y={75} width={92} height={5} rx={2} fill="#232731" stroke="#313643" strokeWidth={1} />

                              {/* Bench angle indicator guide */}
                              {isInclineFocus && (
                                <path 
                                  d="M 50 75 L 148 75 M 50 75 L 148 64" 
                                  stroke="#76e2a1" 
                                  strokeWidth={1} 
                                  strokeDasharray="3 3" 
                                  opacity={0.5} 
                                />
                              )}

                              {/* Athlete Buttocks & Legs (Leg drive to floor) */}
                              <path 
                                d="M 124 75 Q 134 82 138 92 L 138 108" 
                                stroke="#374151" 
                                strokeWidth={7.5} 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                fill="none" 
                              />
                              {/* Athlete Foot flat on the platform */}
                              <line 
                                x1={133} 
                                y1={108} 
                                x2={144} 
                                y2={108} 
                                stroke={isFeetFocus ? "#76e2a1" : "#4B5563"} 
                                strokeWidth={isFeetFocus ? 4.5 : 3.5} 
                                strokeLinecap="round" 
                              />

                              {/* Pulse ring for foot drive highlight */}
                              {isFeetFocus && (
                                <circle cx={138} cy={108} r={6} fill="none" stroke="#76e2a1" strokeWidth={1.5} className="animate-pulse" />
                              )}

                              {/* Athlete Head */}
                              <circle cx={65} cy={65} r={7.5} fill="#4B5563" />
                              {/* Athlete Neck */}
                              <line x1={71} y1={68} x2={79} y2={74} stroke="#4B5563" strokeWidth={3} strokeLinecap="round" />

                              {/* Athlete Torso/Chest capsule */}
                              <path 
                                d="M 76 75 L 128 75" 
                                stroke="#374151" 
                                strokeWidth={11} 
                                strokeLinecap="round" 
                              />

                              {/* Muscle activation glow */}
                              <circle 
                                cx={104} 
                                cy={71} 
                                r={12 + barProgress * 6} 
                                fill="#76e2a1" 
                                opacity={0.15 + barProgress * 0.3} 
                              />

                              {/* Left Arm (Deep background shadow arm for 3D look) */}
                              <path 
                                d={`M ${leftShoulderX} ${leftShoulderY} L ${leftElbowX} ${leftElbowY} L ${leftHandX} ${leftHandY}`} 
                                stroke={isElbowsFocus ? "#76e2a1" : "#5a6275"} 
                                strokeWidth={isElbowsFocus ? 5 : 4} 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                fill="none" 
                              />

                              {/* Right Arm (Foreground arm) */}
                              <path 
                                d={`M ${rightShoulderX} ${rightShoulderY} L ${rightElbowX} ${rightElbowY} L ${rightHandX} ${rightHandY}`} 
                                stroke={isElbowsFocus ? "#76e2a1" : "#76e2a1"} 
                                strokeWidth={isElbowsFocus ? 5 : 4} 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                fill="none" 
                              />

                              {/* Elbow focus indicator guides */}
                              {isElbowsFocus && (
                                <>
                                  <circle cx={leftElbowX} cy={leftElbowY} r={7} fill="none" stroke="#76e2a1" strokeWidth={1.5} className="animate-pulse" />
                                  <circle cx={rightElbowX} cy={rightElbowY} r={7} fill="none" stroke="#76e2a1" strokeWidth={1.5} className="animate-pulse" />
                                </>
                              )}

                              {/* Steel Barbell Bar */}
                              <line 
                                x1={45} 
                                y1={currentY} 
                                x2={165} 
                                y2={currentY} 
                                stroke="#9CA3AF" 
                                strokeWidth={3} 
                                strokeLinecap="round" 
                              />

                              {/* Left plates */}
                              <rect x={38} y={currentY - 14} width={7} height={28} rx={1} fill="#2d323e" />
                              <rect x={30} y={currentY - 11} width={6} height={22} rx={1} fill="#76e2a1" />
                              <rect x={45} y={currentY - 4} width={3} height={8} fill="#9CA3AF" />

                              {/* Right plates */}
                              <rect x={163} y={currentY - 4} width={3} height={8} fill="#9CA3AF" />
                              <rect x={166} y={currentY - 14} width={7} height={28} rx={1} fill="#2d323e" />
                              <rect x={175} y={currentY - 11} width={6} height={22} rx={1} fill="#76e2a1" />
                            </svg>
                          );
                        } else if (selectedTutorialKey === 'incline') {
                          // Incline Dumbbell Press SVG
                          const leftDumbbellX = 85 - barProgress * 15;
                          const leftDumbbellY = 40 + barProgress * 30;
                          const rightDumbbellX = 115 + barProgress * 15;
                          const rightDumbbellY = 40 + barProgress * 30;
                          
                          return (
                            <svg viewBox="0 0 200 120" className="w-full h-full absolute inset-0 select-none pointer-events-none">
                              {/* Angled bench frame */}
                              <line x1={50} y1={95} x2={140} y2={45} stroke="#2d323e" strokeWidth={5} strokeLinecap="round" />
                              <line x1={95} y1={70} x2={95} y2={108} stroke="#1f222a" strokeWidth={4} strokeLinecap="round" />
                              
                              {/* Athlete head and body along bench */}
                              <circle cx={125} cy={53} r={7.5} fill="#4B5563" />
                              <path d="M 120 56 L 70 85" stroke="#374151" strokeWidth={11} strokeLinecap="round" />
                              
                              {/* Muscle activation glow */}
                              <circle cx={95} cy={70} r={10 + barProgress * 6} fill="#76e2a1" opacity={0.15 + barProgress * 0.3} />

                              {/* Dumbbells */}
                              {/* Left dumbbell */}
                              <line x1={leftDumbbellX - 8} y1={leftDumbbellY} x2={leftDumbbellX + 8} y2={leftDumbbellY} stroke="#9CA3AF" strokeWidth={3} strokeLinecap="round" />
                              <rect x={leftDumbbellX - 11} y={leftDumbbellY - 6} width={3} height={12} rx={1} fill="#76e2a1" />
                              <rect x={leftDumbbellX + 8} y={leftDumbbellY - 6} width={3} height={12} rx={1} fill="#76e2a1" />
                              
                              {/* Right dumbbell */}
                              <line x1={rightDumbbellX - 8} y1={rightDumbbellY} x2={rightDumbbellX + 8} y2={rightDumbbellY} stroke="#9CA3AF" strokeWidth={3} strokeLinecap="round" />
                              <rect x={rightDumbbellX - 11} y={rightDumbbellY - 6} width={3} height={12} rx={1} fill="#76e2a1" />
                              <rect x={rightDumbbellX + 8} y={rightDumbbellY - 6} width={3} height={12} rx={1} fill="#76e2a1" />
                              
                              <text x={100} y={115} fill="#76e2a1" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">INCLINE BIO-STABILITY</text>
                            </svg>
                          );
                        } else if (selectedTutorialKey === 'decline') {
                          // Decline Dumbbell Press SVG
                          const leftDumbbellX = 85 - barProgress * 10;
                          const leftDumbbellY = 55 + barProgress * 25;
                          const rightDumbbellX = 115 + barProgress * 10;
                          const rightDumbbellY = 55 + barProgress * 25;
                          
                          return (
                            <svg viewBox="0 0 200 120" className="w-full h-full absolute inset-0 select-none pointer-events-none">
                              {/* Declined bench frame */}
                              <line x1={50} y1={45} x2={140} y2={95} stroke="#2d323e" strokeWidth={5} strokeLinecap="round" />
                              <line x1={95} y1={70} x2={95} y2={108} stroke="#1f222a" strokeWidth={4} strokeLinecap="round" />
                              
                              {/* Athlete head and body along bench */}
                              <circle cx={65} cy={53} r={7.5} fill="#4B5563" />
                              <path d="M 70 56 L 120 84" stroke="#374151" strokeWidth={11} strokeLinecap="round" />
                              
                              {/* Muscle activation glow */}
                              <circle cx={95} cy={70} r={10 + barProgress * 6} fill="#76e2a1" opacity={0.15 + barProgress * 0.3} />

                              {/* Dumbbells */}
                              {/* Left dumbbell */}
                              <line x1={leftDumbbellX - 8} y1={leftDumbbellY} x2={leftDumbbellX + 8} y2={leftDumbbellY} stroke="#9CA3AF" strokeWidth={3} strokeLinecap="round" />
                              <rect x={leftDumbbellX - 11} y={leftDumbbellY - 6} width={3} height={12} rx={1} fill="#76e2a1" />
                              <rect x={leftDumbbellX + 8} y={leftDumbbellY - 6} width={3} height={12} rx={1} fill="#76e2a1" />
                              
                              {/* Right dumbbell */}
                              <line x1={rightDumbbellX - 8} y1={rightDumbbellY} x2={rightDumbbellX + 8} y2={rightDumbbellY} stroke="#9CA3AF" strokeWidth={3} strokeLinecap="round" />
                              <rect x={rightDumbbellX - 11} y={rightDumbbellY - 6} width={3} height={12} rx={1} fill="#76e2a1" />
                              <rect x={rightDumbbellX + 8} y={rightDumbbellY - 6} width={3} height={12} rx={1} fill="#76e2a1" />
                              
                              <text x={100} y={115} fill="#76e2a1" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">DECLINE BIO-STABILITY</text>
                            </svg>
                          );
                        } else if (selectedTutorialKey === 'cable') {
                          // Cable Pec Flys SVG
                          const leftHandX = 45 + barProgress * 50;
                          const leftHandY = 65 + barProgress * 10;
                          const rightHandX = 155 - barProgress * 50;
                          const rightHandY = 65 + barProgress * 10;
                          
                          return (
                            <svg viewBox="0 0 200 120" className="w-full h-full absolute inset-0 select-none pointer-events-none">
                              {/* Standing pulley frame */}
                              <line x1={25} y1={20} x2={25} y2={100} stroke="#1f222a" strokeWidth={4} strokeLinecap="round" />
                              <line x1={175} y1={20} x2={175} y2={100} stroke="#1f222a" strokeWidth={4} strokeLinecap="round" />
                              
                              {/* Pulleys */}
                              <circle cx={25} cy={40} r={4} fill="#2d323e" stroke="#76e2a1" strokeWidth={1} />
                              <circle cx={175} cy={40} r={4} fill="#2d323e" stroke="#76e2a1" strokeWidth={1} />
                              
                              {/* Athlete standing in the center */}
                              <circle cx={100} cy={45} r={8} fill="#4B5563" />
                              <line x1={100} y1={53} x2={100} y2={95} stroke="#374151" strokeWidth={10} strokeLinecap="round" />
                              
                              {/* Cable lines */}
                              <line x1={25} y1={40} x2={leftHandX} y2={leftHandY} stroke="#9CA3AF" strokeWidth={1.5} strokeDasharray="2 2" />
                              <line x1={175} y1={40} x2={rightHandX} y2={rightHandY} stroke="#9CA3AF" strokeWidth={1.5} strokeDasharray="2 2" />
                              
                              {/* Hands */}
                              <circle cx={leftHandX} cy={leftHandY} r={3.5} fill="#76e2a1" />
                              <circle cx={rightHandX} cy={rightHandY} r={3.5} fill="#76e2a1" />
                              
                              {/* Chest Activation glow */}
                              <circle cx={100} cy={55} r={8 + barProgress * 6} fill="#76e2a1" opacity={0.2 + barProgress * 0.4} />
                              
                              <text x={100} y={115} fill="#76e2a1" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">CABLE BIOMECHANICS</text>
                            </svg>
                          );
                        } else if (selectedTutorialKey === 'pullover') {
                          // Dumbbell Pullover SVG
                          const pivotX = 85;
                          const pivotY = 70;
                          const angle = barProgress * 75; // 0 to 75 degrees rotation
                          const rad = (90 + angle) * Math.PI / 185;
                          const armLength = 32;
                          const handX = pivotX - armLength * Math.cos(rad);
                          const handY = pivotY - armLength * Math.sin(rad);
                          
                          return (
                            <svg viewBox="0 0 200 120" className="w-full h-full absolute inset-0 select-none pointer-events-none">
                              {/* Flat bench */}
                              <line x1={60} y1={80} x2={140} y2={80} stroke="#1f222a" strokeWidth={4} strokeLinecap="round" />
                              <rect x={55} y={75} width={90} height={5} rx={2} fill="#232731" stroke="#313643" strokeWidth={1} />
                              
                              {/* Athlete lying on bench */}
                              <circle cx={75} cy={70} r={7.5} fill="#4B5563" />
                              <path d="M 80 73 L 130 73" stroke="#374151" strokeWidth={10} strokeLinecap="round" />
                              
                              {/* Overhead rotating arm */}
                              <line x1={pivotX} y1={pivotY} x2={handX} y2={handY} stroke="#76e2a1" strokeWidth={4} strokeLinecap="round" />
                              
                              {/* Dumbbell held in hand */}
                              <circle cx={handX} cy={handY} r={5} fill="#9CA3AF" />
                              <line x1={handX - 6} y1={handY} x2={handX + 6} y2={handY} stroke="#374151" strokeWidth={3} strokeLinecap="round" />
                              
                              {/* Lats activation glow */}
                              <circle cx={92} cy={73} r={10} fill="#76e2a1" opacity={0.1 + barProgress * 0.25} />
                              
                              <text x={100} y={115} fill="#76e2a1" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">PULLOVER CORE-DRIVE</text>
                            </svg>
                          );
                        }

                        return null;
                      })()
                    )}

                    {/* Simulated visual timeline details */}
                    <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[8px] font-mono z-20">
                      <div className="bg-black/75 px-1.5 py-0.5 rounded text-gray-400">
                        {lang === 'en' ? 'REP TEMPO' : 'ល្បឿនហាត់'}: <span className="text-[#76e2a1] font-bold">{(3 / videoSpeed).toFixed(1)}s</span>
                      </div>
                      <div className="bg-black/75 px-1.5 py-0.5 rounded text-gray-400 uppercase">
                        {videoChapter}
                      </div>
                    </div>

                    {/* Live screen overlay watermark */}
                    <div className="absolute top-2 left-2 text-[8px] font-mono uppercase bg-[#76e2a1]/10 text-[#76e2a1] px-1.5 py-0.5 rounded font-bold tracking-wider z-20">
                      {playerMode === 'real' ? (lang === 'en' ? 'CAMERA ACTIVE' : 'កាមេរ៉ាសកម្ម') : (lang === 'en' ? 'ANALYSIS ACTIVE' : 'ការបង្ហាញវិភាគ')}
                    </div>
                  </div>

                  {/* Progress Seek Scrubber Bar (Interactive!) */}
                  <div 
                    className="w-full h-1.5 bg-[#232731] rounded-full overflow-hidden relative cursor-pointer group mb-2"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickX = e.clientX - rect.left;
                      const percentage = clickX / rect.width;
                      const newSeconds = Math.round(percentage * 150);
                      setVideoTime(newSeconds);
                    }}
                  >
                    <div 
                      className="h-full bg-gradient-to-r from-[#76e2a1] to-[#5cd38c] rounded-full"
                      style={{ width: `${(videoTime / 150) * 100}%` }}
                    />
                  </div>

                  {/* Controller buttons & Speed controller */}
                  <div className="flex items-center justify-between mb-3 bg-[#111317] p-2 rounded-xl border border-[#232731]">
                    {/* Play/Pause Button */}
                    <button
                      onClick={() => setVideoPlaying(!videoPlaying)}
                      className="p-2 rounded-lg bg-[#1a1d24] hover:bg-[#232731] text-[#76e2a1] transition-all"
                      title={videoPlaying ? "Pause" : "Play"}
                    >
                      {videoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    </button>

                    {/* Running Time Display */}
                    <div className="text-[10px] font-mono font-bold text-gray-300">
                      {formatVideoTime(videoTime)} <span className="text-gray-500">/ 2:30</span>
                    </div>

                    {/* Playback speed options */}
                    <div className="flex space-x-1 bg-[#1a1d24] p-0.5 rounded-lg border border-[#232731]/50">
                      {([1, 1.5, 2, 3] as number[]).map((sp) => {
                        const isSelected = videoSpeed === sp;
                        return (
                          <button
                            key={sp}
                            onClick={() => setVideoSpeed(sp)}
                            className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                              isSelected 
                                ? 'bg-[#76e2a1] text-[#111317]' 
                                : 'text-gray-400 hover:text-white'
                            }`}
                          >
                            {sp}x
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Chapters Quick Jump Shortcuts */}
                  <div className="grid grid-cols-3 gap-1.5 mb-3">
                    {currentTutorial?.chapters.map((ch) => {
                      const isActive = videoChapter === ch.id;
                      return (
                        <button
                          key={ch.id}
                          onClick={() => handleChapterSelect(ch.id)}
                          className={`py-1.5 px-1 rounded-lg text-[10px] font-bold font-sans transition-all border flex flex-col items-center justify-center ${
                            isActive 
                              ? 'bg-[#76e2a1] border-[#76e2a1] text-[#111317]' 
                              : 'bg-[#1a1d24] border-[#232731] text-gray-400 hover:text-white'
                          }`}
                        >
                          <span className="truncate w-full text-center">
                            {lang === 'en' ? ch.label : ch.labelKh}
                          </span>
                          <span className="text-[8px] opacity-70 font-mono mt-0.5">{ch.time}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic Contextual Training guidelines depending on chapter selected */}
                  {activeChapterObj && (
                    <div className="text-left space-y-1.5 text-xs text-gray-300 font-sans px-1.5 py-2.5 bg-[#1a1d24] border border-[#232731] rounded-xl">
                      <h5 className="font-bold text-white text-[11px] flex items-center space-x-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#76e2a1]" />
                        <span>
                          {lang === 'en' ? activeChapterObj.label : activeChapterObj.labelKh}
                        </span>
                      </h5>
                      <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
                        {lang === 'en' ? activeChapterObj.desc : activeChapterObj.descKh}
                      </p>
                    </div>
                  )}

                  <button 
                    onClick={() => setActiveVideoModal(false)}
                    className="w-full mt-3 py-2.5 bg-[#232731] hover:bg-gray-700 text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    {t.close}
                  </button>
                </div>
              </motion.div>
            );
          })()
        )}
      </AnimatePresence>

      {/* Celebration Modal Overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-[#111317]/95 flex flex-col items-center justify-center px-6 text-center"
          >
            <div className="absolute top-1/4 w-72 h-72 bg-[#76e2a1]/10 rounded-full blur-3xl -z-10" />

            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              transition={{ type: "spring", damping: 15 }}
              className="flex flex-col items-center"
            >
              <div className="w-14 h-14 bg-[#76e2a1]/20 border border-[#76e2a1]/30 rounded-xl flex items-center justify-center text-[#76e2a1] mb-5">
                <Sparkles className="w-7 h-7 animate-pulse" />
              </div>

              <h3 className="text-xl font-black font-sans tracking-tight text-white mb-2 uppercase">
                {t.workoutCompleted}
              </h3>
              <p className="text-[11px] text-gray-400 font-sans max-w-xs mb-6">
                {t.workoutCompletedDesc}
              </p>

              {/* Achievement stats grid */}
              <div className="grid grid-cols-3 gap-2.5 w-full max-w-sm mb-8">
                <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-2.5 text-center">
                  <Flame className="w-4 h-4 text-[#76e2a1] mx-auto mb-1" />
                  <span className="text-[9px] text-gray-400 font-sans block">{t.energyBurned}</span>
                  <span className="text-xs font-bold font-mono text-white mt-0.5 block">
                    {session.caloriesBurned} <span className="text-[8px] text-gray-500 font-normal">kcal</span>
                  </span>
                </div>

                <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-2.5 text-center">
                  <TrendingUp className="w-4 h-4 text-[#76e2a1] mx-auto mb-1" />
                  <span className="text-[9px] text-gray-400 font-sans block">{t.volumeLifted}</span>
                  <span className="text-xs font-bold font-mono text-white mt-0.5 block">
                    {session.volumeKg} <span className="text-[8px] text-gray-500 font-normal">kg</span>
                  </span>
                </div>

                <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-2.5 text-center">
                  <Trophy className="w-4 h-4 text-[#76e2a1] mx-auto mb-1" />
                  <span className="text-[9px] text-gray-400 font-sans block">{t.streak}</span>
                  <span className="text-xs font-bold font-mono text-white mt-0.5 block">
                    15 <span className="text-[8px] text-gray-500 font-normal">{t.days}</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col space-y-2.5 w-full max-w-xs">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={confirmFinish}
                  className="py-3 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] rounded-full font-bold text-xs tracking-wide shadow-lg shadow-[#76e2a1]/15 transition-colors"
                >
                  {t.saveAndLog}
                </motion.button>
                <button
                  onClick={() => setShowCelebration(false)}
                  className="py-2 text-[10px] text-gray-400 hover:text-white transition-colors"
                >
                  {t.adjustSets}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

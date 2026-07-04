/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Check, Dumbbell, Sparkles } from 'lucide-react';
import { Exercise, Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface AddExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddExercise: (newExercise: Exercise) => void;
  lang: Language;
}

const TEMPLATE_EXERCISES = [
  { name: "Incline Chest Press - Barbell", target: "Chest" },
  { name: "Cable Chest Crossovers", target: "Chest" },
  { name: "Weighted Push-Ups", target: "Chest" },
  { name: "Dumbbell Chest Flys", target: "Chest" },
  { name: "Barbell Rows", target: "Back" },
  { name: "Hammer Curls", target: "Arms" },
  { name: "Overhead Dumbbell Extension", target: "Arms" },
  { name: "Weighted Planks", target: "Abs" },
  { name: "Kettlebell Squats", target: "Legs" }
];

export default function AddExerciseModal({ isOpen, onClose, onAddExercise, lang }: AddExerciseModalProps) {
  const t = TRANSLATIONS[lang];
  const [customName, setCustomName] = useState('');
  const [customTarget, setCustomTarget] = useState('Chest');
  const [setsCount, setSetsCount] = useState(3);
  const [repsCount, setRepsCount] = useState(12);
  const [weightKg, setWeightKg] = useState(20);

  if (!isOpen) return null;

  const handleSelectTemplate = (tpl: typeof TEMPLATE_EXERCISES[0]) => {
    setCustomName(tpl.name);
    setCustomTarget(tpl.target);
  };

  const handleSave = () => {
    if (!customName.trim()) return;

    const setsList = Array.from({ length: setsCount }).map(() => ({
      reps: repsCount,
      weight: weightKg,
      completed: false
    }));

    const newEx: Exercise = {
      id: `ex-custom-${Date.now()}`,
      name: customName,
      target: customTarget,
      sets: setsList,
      completed: false
    };

    onAddExercise(newEx);
    setCustomName('');
    onClose();
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col justify-end">
      {/* Backdrop Closer */}
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className="w-full bg-[#16191f] border-t border-[#232731] rounded-t-[32px] p-6 max-h-[90%] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#232731] mb-5">
          <div className="flex items-center space-x-2">
            <Dumbbell className="w-5 h-5 text-[#76e2a1]" />
            <h3 className="text-base font-extrabold text-white font-sans uppercase">
              {t.addExercise}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#232731] text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Templates Picker */}
        <div className="mb-5">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
            {lang === 'en' ? "Pick from Templates" : "ជ្រើសរើសពីគំរូហាត់"}
          </span>
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {TEMPLATE_EXERCISES.map((tpl) => (
              <button
                key={tpl.name}
                onClick={() => handleSelectTemplate(tpl)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-sans transition-colors border ${
                  customName === tpl.name
                    ? 'bg-[#76e2a1]/10 border-[#76e2a1] text-[#76e2a1]'
                    : 'bg-[#1e222b] border-[#2d323e] text-gray-300 hover:text-white'
                }`}
              >
                {tpl.name}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Inputs */}
        <div className="space-y-4 mb-6">
          {/* Name */}
          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
              {t.exerciseName}
            </label>
            <input 
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder={lang === 'en' ? "e.g. Dumbbell Incline Curls" : "ឧ. លើកដុំដែកផ្អៀងខ្លួន"}
              className="w-full px-4 py-3 rounded-xl bg-[#1e222b] border border-[#2d323e] text-white text-sm font-sans focus:outline-none focus:border-[#76e2a1] transition-colors"
            />
          </div>

          {/* Target Group & Sets Count */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                {t.targetMuscles}
              </label>
              <select
                value={customTarget}
                onChange={(e) => setCustomTarget(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#1e222b] border border-[#2d323e] text-white text-sm font-sans focus:outline-none focus:border-[#76e2a1]"
              >
                <option value="Chest">Chest</option>
                <option value="Back">Back</option>
                <option value="Legs">Legs</option>
                <option value="Arms">Arms</option>
                <option value="Abs">Abs</option>
                <option value="Shoulders">Shoulders</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                {t.sets}
              </label>
              <div className="flex items-center bg-[#1e222b] border border-[#2d323e] rounded-xl px-2">
                <button 
                  type="button"
                  onClick={() => setSetsCount(Math.max(1, setsCount - 1))}
                  className="px-2.5 py-3 text-gray-400 hover:text-white"
                >
                  -
                </button>
                <span className="flex-1 text-center font-mono text-sm text-white font-bold">
                  {setsCount}
                </span>
                <button 
                  type="button"
                  onClick={() => setSetsCount(Math.min(8, setsCount + 1))}
                  className="px-2.5 py-3 text-gray-400 hover:text-white"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Reps Count & Weight */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                {t.reps}
              </label>
              <div className="flex items-center bg-[#1e222b] border border-[#2d323e] rounded-xl px-2">
                <button 
                  type="button"
                  onClick={() => setRepsCount(Math.max(1, repsCount - 1))}
                  className="px-2.5 py-3 text-gray-400 hover:text-white"
                >
                  -
                </button>
                <span className="flex-1 text-center font-mono text-sm text-white font-bold">
                  {repsCount}
                </span>
                <button 
                  type="button"
                  onClick={() => setRepsCount(Math.min(30, repsCount + 1))}
                  className="px-2.5 py-3 text-gray-400 hover:text-white"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                {t.weight} (kg)
              </label>
              <div className="flex items-center bg-[#1e222b] border border-[#2d323e] rounded-xl px-2">
                <button 
                  type="button"
                  onClick={() => setWeightKg(Math.max(0, weightKg - 2.5))}
                  className="px-2.5 py-3 text-gray-400 hover:text-white"
                >
                  -
                </button>
                <span className="flex-1 text-center font-mono text-sm text-[#76e2a1] font-bold">
                  {weightKg}
                </span>
                <button 
                  type="button"
                  onClick={() => setWeightKg(Math.min(300, weightKg + 2.5))}
                  className="px-2.5 py-3 text-gray-400 hover:text-white"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3.5 bg-[#1e222b] hover:bg-[#232731] border border-[#2d323e] rounded-xl text-gray-300 font-bold text-xs font-sans transition-colors"
          >
            {t.cancel}
          </button>
          <button
            type="button"
            disabled={!customName.trim()}
            onClick={handleSave}
            className={`flex-1 py-3.5 rounded-xl font-bold text-xs font-sans flex items-center justify-center space-x-1.5 transition-all ${
              customName.trim()
                ? 'bg-[#76e2a1] text-[#111317] hover:bg-[#62cb8d] shadow-lg shadow-[#76e2a1]/10'
                : 'bg-gray-700 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>{t.saveExercise}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

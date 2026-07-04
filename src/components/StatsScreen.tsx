/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Flame, Dumbbell, Award, Plus, Calendar } from 'lucide-react';
import { WEIGHT_HISTORY, CALORIE_HISTORY } from '../data';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface StatsScreenProps {
  onAddWeightLog: (weight: number) => void;
  weightHistory: { date: string; weight: number }[];
  lang: Language;
}

export default function StatsScreen({ onAddWeightLog, weightHistory, lang }: StatsScreenProps) {
  const t = TRANSLATIONS[lang];
  const [newWeight, setNewWeight] = useState<string>("");
  const [showLogModal, setShowLogModal] = useState<boolean>(false);

  // SVG dimensions for charts
  const width = 320;
  const height = 140;
  const padding = 30;

  // 1. Weight Chart calculations (SVG line)
  const weights = weightHistory.map(w => w.weight);
  const minWeight = Math.min(...weights) - 0.5;
  const maxWeight = Math.max(...weights) + 0.5;
  const weightRange = maxWeight - minWeight;

  const getWeightX = (index: number) => {
    return padding + (index * (width - padding * 2)) / (weightHistory.length - 1);
  };

  const getWeightY = (val: number) => {
    return height - padding - ((val - minWeight) * (height - padding * 2)) / weightRange;
  };

  // Generate path data for weight line
  let weightPath = "";
  let weightAreaPath = "";

  if (weightHistory.length > 0) {
    weightHistory.forEach((item, index) => {
      const x = getWeightX(index);
      const y = getWeightY(item.weight);
      if (index === 0) {
        weightPath = `M ${x} ${y}`;
        weightAreaPath = `M ${x} ${height - padding} L ${x} ${y}`;
      } else {
        weightPath += ` L ${x} ${y}`;
        weightAreaPath += ` L ${x} ${y}`;
      }
      if (index === weightHistory.length - 1) {
        weightAreaPath += ` L ${x} ${height - padding} Z`;
      }
    });
  }

  // 2. Calorie Chart calculations (SVG Bars)
  const maxCalorie = 2500;
  const barWidth = 14;
  const gap = 16;
  const chartOffset = 45;

  const handleWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(newWeight);
    if (!isNaN(parsed) && parsed > 0) {
      onAddWeightLog(parsed);
      setNewWeight("");
      setShowLogModal(false);
    }
  };

  return (
    <div id="stats-screen" className="flex flex-col h-full bg-[#111317] text-white overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f222a]">
        <span className="text-xs font-bold text-gray-400 font-sans tracking-widest">{t.statsHeading.toUpperCase()}</span>
        <button 
          onClick={() => setShowLogModal(true)}
          className="flex items-center space-x-1 bg-[#1a1d24] border border-[#232731] hover:border-[#76e2a1]/40 px-3 py-1 rounded-full text-xs text-[#76e2a1] font-bold transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{lang === 'en' ? 'Log Weight' : 'កត់ត្រាទម្ងន់'}</span>
        </button>
      </div>

      {/* Mini Stats Grid */}
      <div className="grid grid-cols-2 gap-3 px-4 pt-4 pb-2">
        <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-4 flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-[#76e2a1]/10 text-[#76e2a1]">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-sans">
              {lang === 'en' ? 'Current Weight' : 'ទម្ងន់បច្ចុប្បន្ន'}
            </span>
            <span className="text-base font-bold font-mono">
              {weightHistory[weightHistory.length - 1]?.weight} <span className="text-xs text-gray-500 font-normal">kg</span>
            </span>
          </div>
        </div>

        <div className="bg-[#1a1d24] border border-[#232731] rounded-xl p-4 flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-[#76e2a1]/10 text-[#76e2a1]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-sans">
              {t.streakHeader}
            </span>
            <span className="text-base font-bold font-mono">
              15 <span className="text-xs text-gray-500 font-normal">{t.days}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Weight Trend Chart */}
      <div className="px-4 py-2">
        <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h4 className="text-sm font-bold text-white font-sans">{t.weightTrend}</h4>
              <p className="text-[10px] text-gray-400 font-sans">
                {lang === 'en' ? 'Steady decline — last logs' : 'ការថយចុះជាលំដាប់ — កំណត់ត្រាចុងក្រោយ'}
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-[#76e2a1] bg-[#76e2a1]/10 px-2.5 py-0.5 rounded-full">
              {lang === 'en' ? '-0.8 kg logged' : '-០.៨ គីឡូក្រាម'}
            </span>
          </div>

          {/* SVG Weight Line Chart */}
          <div className="w-full flex justify-center">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
              <defs>
                <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#76e2a1" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#76e2a1" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid lines */}
              <line x1={padding} y1={getWeightY(minWeight)} x2={width - padding} y2={getWeightY(minWeight)} stroke="#232731" strokeWidth="1" strokeDasharray="3" />
              <line x1={padding} y1={getWeightY((minWeight + maxWeight) / 2)} x2={width - padding} y2={getWeightY((minWeight + maxWeight) / 2)} stroke="#232731" strokeWidth="1" strokeDasharray="3" />
              <line x1={padding} y1={getWeightY(maxWeight)} x2={width - padding} y2={getWeightY(maxWeight)} stroke="#232731" strokeWidth="1" strokeDasharray="3" />

              {/* Grid Y labels */}
              <text x={padding - 5} y={getWeightY(maxWeight) + 3} fill="#525866" fontSize="8" fontFamily="monospace" textAnchor="end">{maxWeight.toFixed(1)}</text>
              <text x={padding - 5} y={getWeightY((minWeight + maxWeight) / 2) + 3} fill="#525866" fontSize="8" fontFamily="monospace" textAnchor="end">{((minWeight + maxWeight) / 2).toFixed(1)}</text>
              <text x={padding - 5} y={getWeightY(minWeight) + 3} fill="#525866" fontSize="8" fontFamily="monospace" textAnchor="end">{minWeight.toFixed(1)}</text>

              {/* Area path */}
              <path d={weightAreaPath} fill="url(#weightGrad)" />

              {/* Line path */}
              <path d={weightPath} fill="none" stroke="#76e2a1" strokeWidth="2.5" strokeLinecap="round" />

              {/* Dots and Tooltips */}
              {weightHistory.map((item, index) => {
                const cx = getWeightX(index);
                const cy = getWeightY(item.weight);
                return (
                  <g key={index} className="group cursor-pointer">
                    <circle 
                      cx={cx} 
                      cy={cy} 
                      r="4" 
                      fill="#111317" 
                      stroke="#76e2a1" 
                      strokeWidth="2" 
                    />
                    <text 
                      x={cx} 
                      y={cy - 8} 
                      fill="#76e2a1" 
                      fontSize="8" 
                      fontFamily="monospace" 
                      fontWeight="bold" 
                      textAnchor="middle"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    >
                      {item.weight}
                    </text>
                    {/* X-axis Label */}
                    <text 
                      x={cx} 
                      y={height - 10} 
                      fill="#525866" 
                      fontSize="8" 
                      fontFamily="sans-serif" 
                      textAnchor="middle"
                    >
                      {item.date}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Calorie Intake vs Burned Chart */}
      <div className="px-4 py-2 pb-24">
        <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h4 className="text-sm font-bold text-white font-sans">{t.calorieTrend}</h4>
              <p className="text-[10px] text-gray-400 font-sans">
                {lang === 'en' ? 'Daily Balance Summary' : 'សេចក្តីសង្ខេបសមតុល្យប្រចាំថ្ងៃ'}
              </p>
            </div>
            <div className="flex space-x-3 text-[10px] font-sans">
              <div className="flex items-center space-x-1.5">
                <div className="w-2.5 h-2.5 bg-[#76e2a1] rounded" />
                <span className="text-gray-400">{t.intake}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <div className="w-2.5 h-2.5 bg-gray-600 rounded" />
                <span className="text-gray-400">{t.burned}</span>
              </div>
            </div>
          </div>

          {/* SVG Bar Chart */}
          <div className="w-full flex justify-center">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
              {/* Horizontal grid lines */}
              <line x1={chartOffset} y1={20} x2={width - 20} y2={20} stroke="#232731" strokeWidth="1" strokeDasharray="3" />
              <line x1={chartOffset} y1={height / 2} x2={width - 20} y2={height / 2} stroke="#232731" strokeWidth="1" strokeDasharray="3" />
              <line x1={chartOffset} y1={height - 30} x2={width - 20} y2={height - 30} stroke="#232731" strokeWidth="1" />

              {/* Y Axis labels */}
              <text x={chartOffset - 8} y={23} fill="#525866" fontSize="8" fontFamily="monospace" textAnchor="end">2.5k</text>
              <text x={chartOffset - 8} y={height / 2 + 3} fill="#525866" fontSize="8" fontFamily="monospace" textAnchor="end">1.2k</text>
              <text x={chartOffset - 8} y={height - 27} fill="#525866" fontSize="8" fontFamily="monospace" textAnchor="end">0</text>

              {/* Bars render */}
              {CALORIE_HISTORY.map((item, index) => {
                const groupWidth = barWidth * 2 + gap;
                const startX = chartOffset + 15 + index * (groupWidth + 10);
                
                // Scale values
                const intakeHeight = ((item.consumed / maxCalorie) * (height - 50));
                const burnedHeight = ((item.burned / maxCalorie) * (height - 50));

                const intakeY = height - 30 - intakeHeight;
                const burnedY = height - 30 - burnedHeight;

                return (
                  <g key={index}>
                    {/* Consumed Bar */}
                    <rect 
                      x={startX} 
                      y={intakeY} 
                      width={barWidth} 
                      height={intakeHeight} 
                      fill="#76e2a1" 
                      rx="3" 
                    />
                    {/* Burned Bar */}
                    <rect 
                      x={startX + barWidth + 3} 
                      y={burnedY} 
                      width={barWidth} 
                      height={burnedHeight} 
                      fill="#3a3f4d" 
                      rx="3" 
                    />
                    
                    {/* Bar Top Values (hover or small font) */}
                    <text 
                      x={startX + barWidth / 2} 
                      y={intakeY - 4} 
                      fill="#76e2a1" 
                      fontSize="7" 
                      fontFamily="monospace" 
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {item.consumed}
                    </text>

                    {/* Day labels */}
                    <text 
                      x={startX + barWidth + 1.5} 
                      y={height - 12} 
                      fill="#525866" 
                      fontSize="8" 
                      fontFamily="sans-serif" 
                      textAnchor="middle"
                    >
                      {item.date}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Weight Log Modal Overlay */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-5 w-full max-w-xs text-white">
            <h3 className="text-base font-bold font-sans text-white mb-2">{lang === 'en' ? 'Log Weight' : 'កត់ត្រាទម្ងន់'}</h3>
            <p className="text-xs text-gray-400 mb-4 font-sans">
              {lang === 'en' ? 'Enter your current weight in kg. This updates your trend line.' : 'បញ្ចូលទម្ងន់បច្ចុប្បន្នរបស់អ្នកគិតជាគីឡូក្រាម ដើម្បីធ្វើបច្ចុប្បន្នភាពគំនូសតាង។'}
            </p>
            <form onSubmit={handleWeightSubmit}>
              <div className="relative flex items-center mb-4">
                <input 
                  type="number" 
                  step="0.1"
                  required
                  placeholder="78.4"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="w-full bg-[#111317] border border-[#232731] focus:border-[#76e2a1] rounded-xl px-4 py-3 text-lg font-bold font-mono text-white focus:outline-none"
                />
                <span className="absolute right-4 text-sm text-gray-400 font-sans">kg</span>
              </div>
              <div className="flex space-x-2">
                <button 
                  type="button" 
                  onClick={() => setShowLogModal(false)}
                  className="flex-1 py-2.5 bg-[#232731] hover:bg-[#2d323e] text-gray-300 rounded-xl text-xs font-bold font-sans transition-colors"
                >
                  {t.cancel}
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2.5 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] rounded-xl text-xs font-bold font-sans transition-colors"
                >
                  {lang === 'en' ? 'Save' : 'រក្សាទុក'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

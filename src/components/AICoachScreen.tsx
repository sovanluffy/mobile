/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Brain, ArrowUpRight, MessageSquare, Dumbbell, Coffee, Flame } from 'lucide-react';
import { Language, NutritionSummary, WorkoutSession, UserProfile } from '../types';
import { TRANSLATIONS } from '../translations';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

interface AICoachScreenProps {
  lang: Language;
  nutrition: NutritionSummary;
  workoutSession: WorkoutSession;
  userProfile: UserProfile;
}

const PRESET_CHIPS = {
  en: [
    { text: "Analyze my nutrition & macros", icon: Coffee, query: "Analyze my logged nutrition, remaining calories, and macro balance today. Is it optimal for hypertrophy?" },
    { text: "Review my Chest workout sets", icon: Dumbbell, query: "Review my logged Day 1 Chest sets. How can I optimize my incline and flat press volumes?" },
    { text: "Suggest high-protein snacks", icon: Flame, query: "Suggest 3 quick, high-protein snacks to fit my remaining calorie budget." },
    { text: "How to fix Bench Press form?", icon: Sparkles, query: "Give me form-coaching tips for avoiding shoulder impingement during heavy barbell bench presses." }
  ],
  kh: [
    { text: "វិភាគរបបអាហារថ្ងៃនេះ", icon: Coffee, query: "សូមវិភាគរបបអាហារដែលខ្ញុំបានកត់ត្រា និងតុល្យភាពម៉ាក្រូនៅថ្ងៃនេះ។ តើវាល្អសម្រាប់ការលូតលាស់សាច់ដុំដែរឬទេ?" },
    { text: "ពិនិត្យការហាត់ទ្រូងរបស់ខ្ញុំ", icon: Dumbbell, query: "សូមពិនិត្យមើលការហាត់ទ្រូងថ្ងៃទី ១ របស់ខ្ញុំ។ តើខ្ញុំអាចបង្កើនប្រសិទ្ធភាពនៃការលើកដោយរបៀបណា?" },
    { text: "ណែនាំអាហារសម្រន់ប្រូតេអ៊ីន", icon: Flame, query: "សូមណែនាំអាហារសម្រន់ដែលមានប្រូតេអ៊ីនខ្ពស់ចំនួន ៣ មុខដែលសមស្របនឹងកាឡូរីដែលនៅសល់។" },
    { text: "គន្លឹះទម្រង់ហាត់ Bench Press", icon: Sparkles, query: "សូមផ្តល់គន្លឹះណែនាំទម្រង់ហាត់ដ៏ត្រឹមត្រូវសម្រាប់លំហាត់ប្រាណ Bench Press ដើម្បីកុំឱ្យរបួសស្មា។" }
  ]
};

export default function AICoachScreen({ lang, nutrition, workoutSession, userProfile }: AICoachScreenProps) {
  const t = TRANSLATIONS[lang];
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'greet',
      sender: 'ai',
      text: t.coachGreeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingTip, setLoadingTip] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const tips = lang === 'en' ? [
    "Crunching nutrition macro splits...",
    "Reviewing compound movement biomechanics...",
    "Formulating customized training feedback...",
    "Aligning response with athletic hypertrophy principles..."
  ] : [
    "កំពុងវិភាគសមាមាត្រកាបូអ៊ីដ្រាតនិងប្រូតេអ៊ីន...",
    "កំពុងពិនិត្យមើលទម្រង់ចលនាហាត់ប្រាណ...",
    "កំពុងរៀបចំមតិកែលម្អការហ្វឹកហាត់ផ្ទាល់ខ្លួន...",
    "កំពុងតម្រូវឱ្យត្រូវនឹងគោលការណ៍លូតលាស់សាច់ដុំ..."
  ];

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Loading tips rotation
  useEffect(() => {
    if (isLoading) {
      setLoadingTip(tips[0]);
      const interval = setInterval(() => {
        setLoadingTip(prev => {
          const idx = tips.indexOf(prev);
          return tips[(idx + 1) % tips.length];
        });
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  // Simple formatter to convert markdown-like bold (**text**) to bold tags, and lists to block lists
  const formatText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      let content = line;
      // Handle bold
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(content)) !== null) {
        if (match.index > lastIndex) {
          parts.push(content.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} className="text-[#76e2a1] font-bold">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      if (lastIndex < content.length) {
        parts.push(content.substring(lastIndex));
      }

      const isBullet = line.trim().startsWith('-') || line.trim().startsWith('*');
      const renderedContent = parts.length > 0 ? parts : content;

      if (isBullet) {
        return (
          <div key={idx} className="flex items-start space-x-2 my-1.5 pl-2 font-sans text-xs">
            <span className="text-[#76e2a1] mt-1.5 shrink-0 select-none">•</span>
            <span className="leading-relaxed text-text-main">{renderedContent}</span>
          </div>
        );
      }

      return (
        <p key={idx} className="leading-relaxed font-sans text-xs text-text-main my-1">
          {renderedContent}
        </p>
      );
    });
  };

  const sendMessage = async (queryText: string) => {
    if (!queryText.trim()) return;

    // Add user message to state
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Assemble full contextual payload
      const payload = {
        message: queryText,
        lang,
        context: {
          userProfile: {
            name: userProfile.name,
            streak: userProfile.streak,
            level: userProfile.level,
            weightKg: userProfile.weightKg,
            heightCm: userProfile.heightCm
          },
          nutritionSummary: {
            goalCalories: nutrition.goal,
            intakeCalories: nutrition.intake,
            burnedCalories: nutrition.burned,
            carbs: `${nutrition.carbsIntake}g / ${nutrition.carbsGoal}g`,
            protein: `${nutrition.proteinIntake}g / ${nutrition.proteinGoal}g`,
            fat: `${nutrition.fatIntake}g / ${nutrition.fatGoal}g`
          },
          workoutSession: {
            name: workoutSession.name,
            completed: workoutSession.completed,
            exercises: workoutSession.exercises.map(ex => ({
              name: ex.name,
              completed: ex.completed,
              sets: ex.sets.map((s, i) => `Set ${i+1}: ${s.reps} reps @ ${s.weight}kg (${s.completed ? 'Done' : 'Pending'})`)
            }))
          }
        }
      };

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with the server-side coach.");
      }

      const data = await response.json();
      
      const aiMsg: Message = {
        id: `msg-${Date.now()}-ai`,
        sender: 'ai',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);

    } catch (error) {
      console.error("AI Coach Error:", error);
      const errReply = lang === 'en' 
        ? "Coach is temporarily offline. Please verify that your GEMINI_API_KEY is configured in **Settings > Secrets** and restart the session!" 
        : "គ្រូបង្វឹកកំពុងមានបញ្ហាបច្ចេកទេសជាបណ្តោះអាសន្ន។ សូមប្រាកដថា GEMINI_API_KEY របស់អ្នកត្រូវបានកំណត់នៅក្នុង **Settings > Secrets**!";
      
      setMessages(prev => [...prev, {
        id: `msg-${Date.now()}-err`,
        sender: 'ai',
        text: errReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-coach-screen" className="flex flex-col h-full pb-[68px] bg-bg-main text-text-main">
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-main/40">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded bg-[#76e2a1]/10 flex items-center justify-center border border-[#76e2a1]/30">
            <Brain className="w-3.5 h-3.5 text-[#76e2a1]" />
          </div>
          <span className="text-sm font-semibold text-text-main font-sans uppercase">
            {t.coach}
          </span>
        </div>
        <div className="flex items-center space-x-1 bg-bg-card border border-border-main px-2.5 py-0.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#76e2a1] animate-pulse" />
          <span className="text-[10px] font-mono text-text-muted font-bold">LIVE</span>
        </div>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 scrollbar-none">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div 
              key={msg.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs ${
                  isUser 
                    ? 'bg-[#76e2a1] text-[#111317] rounded-tr-none font-semibold font-sans shadow-md' 
                    : 'bg-bg-card text-text-main border border-border-main rounded-tl-none shadow-sm'
                }`}
              >
                {isUser ? (
                  <p className="leading-relaxed font-sans">{msg.text}</p>
                ) : (
                  <div className="text-text-main">{formatText(msg.text)}</div>
                )}
                <span className={`text-[8px] mt-1 block text-right font-mono ${
                  isUser ? 'text-[#111317]/60' : 'text-text-muted'
                }`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        <AnimatePresence>
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="bg-bg-card border border-border-main rounded-2xl rounded-tl-none px-4 py-3 max-w-[85%] flex flex-col space-y-1">
                <div className="flex items-center space-x-2 text-text-muted">
                  <Brain className="w-3.5 h-3.5 text-[#76e2a1] animate-spin" />
                  <span className="text-[10px] font-mono tracking-wider animate-pulse">{loadingTip}</span>
                </div>
                <div className="flex space-x-1.5 pt-1 pl-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-text-muted/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-text-muted/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-text-muted/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={chatEndRef} />
      </div>

      {/* Preset Chips Quick Actions */}
      <div className="border-t border-border-main/40 bg-bg-card/40 p-3 space-y-2">
        <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest block px-1">
          {lang === 'en' ? "Quick coaching context query" : "សំណួរគ្រូបង្វឹក AI រហ័ស"}
        </span>
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {PRESET_CHIPS[lang].map((chip, idx) => {
            const Icon = chip.icon;
            return (
              <button
                key={idx}
                onClick={() => sendMessage(chip.query)}
                className="flex-shrink-0 flex items-center space-x-1.5 bg-bg-card hover:bg-bg-hover border border-border-main text-xs px-2.5 py-1.5 rounded-lg text-text-muted hover:text-text-main transition-all font-sans cursor-pointer"
              >
                <Icon className="w-3.5 h-3.5 text-[#76e2a1] shrink-0" />
                <span>{chip.text}</span>
                <ArrowUpRight className="w-3 h-3 text-text-muted/45 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Input Area */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(inputValue);
        }}
        className="p-3 border-t border-border-main bg-bg-main flex items-center space-x-2"
      >
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={t.askCoach}
          disabled={isLoading}
          className="flex-1 px-4 py-2.5 text-xs rounded-full bg-bg-card border border-border-main text-text-main focus:outline-none focus:border-[#76e2a1] disabled:opacity-50 font-sans transition-colors"
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.95 }}
          disabled={!inputValue.trim() || isLoading}
          className="p-2.5 rounded-full bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] disabled:opacity-45 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
        >
          <Send className="w-4 h-4 stroke-[2.5]" />
        </motion.button>
      </form>
    </div>
  );
}

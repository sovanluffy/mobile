import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../translations';
import { 
  Settings, 
  Droplet as DropIcon, 
  Target as TargetIcon,
  Bell,
  Globe,
  HelpCircle,
  Shield,
  FileText,
  LogOut,
  ChevronRight,
  ChevronLeft,
  X,
  Search,
  Check
} from 'lucide-react';

interface ProfileScreenProps {
  lang: Language;
  onToggleLanguage: (newLang: Language) => void;
  profile: UserProfile;
  onUpdateProfile: (newProfile: UserProfile) => void;
}

export default function ProfileScreen({ lang, onToggleLanguage, profile, onUpdateProfile }: ProfileScreenProps) {
  const t = TRANSLATIONS[lang];
  const [editingField, setEditingField] = useState<'weight' | 'height' | 'age' | null>(null);
  const [waterMl, setWaterMl] = useState<number>(750);
  const waterGoal = 2000;

  // Nested settings states
  const [activeSubScreen, setActiveSubScreen] = useState<null | 'notifications' | 'languages' | 'faq' | 'privacy' | 'terms'>(null);
  const [showLogOutDialog, setShowLogOutDialog] = useState(false);

  // Notifications states
  const [notifPush, setNotifPush] = useState(true);
  const [notifEmail, setNotifEmail] = useState(false);
  const [notifActivity, setNotifActivity] = useState(true);
  const [notifReminders, setNotifReminders] = useState(true);

  // Active language checklist item (English US is default active)
  const [selectedLangItem, setSelectedLangItem] = useState('English (US)');

  // FAQ states
  const [faqSearchQuery, setFaqSearchQuery] = useState('');
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // FAQ data as requested from mockup image
  const FAQ_LIST = [
    {
      q: "How can I search for properties in a specific location?",
      qKh: "តើខ្ញុំអាចស្វែងរកទីតាំងហាត់ប្រាណជាក់លាក់ដោយរបៀបណា?",
      a: "To search for gyms or properties in a specific location, tap the search bar at the top of the Explore page and enter your desired city, neighborhood, or zip code. You can also use the live map view to discover active spots near you by zooming in and out.",
      aKh: "ដើម្បីស្វែងរកក្លឹបហាត់ប្រាណ ឬទីតាំងក្នុងតំបន់ជាក់លាក់ សូមចុចលើរបារស្វែងរកនៅផ្នែកខាងលើនៃទំព័ររុករក ហើយបញ្ចូលឈ្មោះទីក្រុង តំបន់ ឬលេខកូដប្រៃសណីយ៍របស់អ្នក។ អ្នកក៏អាចប្រើផែនទីផ្ទាល់ដើម្បីស្វែងរកក្លឹបនៅជិតអ្នកផងដែរ។"
    },
    {
      q: "Can I save my favorite properties for later viewing?",
      qKh: "តើខ្ញុំអាចរក្សាទុកកន្លែងដែលខ្ញុំចូលចិត្តសម្រាប់មើលពេលក្រោយបានទេ?",
      a: "Yes! Simply tap the heart icon on any gym spot or training program card. This will instantly bookmark the item so you can quickly access it later under your stats or profile tabs.",
      aKh: "បាទ/ចាស! គ្រាន់តែចុចរូបបេះដូងលើក្លឹបហាត់ប្រាណ ឬកម្មវិធីហាត់ណាមួយ។ វានឹងកត់ត្រាទុកភ្លាមៗ ដូច្នេះអ្នកអាចចូលមើលឡើងវិញបានយ៉ាងលឿនក្នុងផ្ទាំងស្ថិតិ ឬប្រវត្តិរូប។"
    },
    {
      q: "How can I contact the seller or real estate agent?",
      qKh: "តើខ្ញុំអាចទាក់ទងគ្រូបង្វឹក ឬភ្នាក់ងារគាំទ្រដោយរបៀបណា?",
      a: "You can chat directly with gym managers and personal coaches. In the Gym Spot details screen, use the 'Trainer Chat Support' panel to send real-time questions, or tap the Email Support / Live Chat buttons on our support screens for 24/7 help.",
      aKh: "អ្នកអាចជជែកផ្ទាល់ជាមួយអ្នកគ្រប់គ្រងក្លឹប ឬគ្រូបង្វឹកផ្ទាល់ខ្លួនបាន។ នៅក្នុងទំព័រព័ត៌មានលម្អិតក្លឹប សូមប្រើប្រអប់ 'ជជែកជាមួយគ្រូបង្វឹក' ដើម្បីផ្ញើសារសួរភ្លាមៗ ឬចុចលើប៊ូតុងអុីម៉ែលគាំទ្រសម្រាប់ជំនួយបន្ថែម។"
    }
  ];

  const handleStepValue = (dir: number) => {
    const updated = { ...profile };
    if (editingField === 'weight') {
      updated.weightKg = Math.max(30, Math.min(250, profile.weightKg + dir * 0.5));
    } else if (editingField === 'height') {
      updated.heightCm = Math.max(100, Math.min(250, profile.heightCm + dir));
    } else if (editingField === 'age') {
      updated.age = Math.max(12, Math.min(100, profile.age + dir));
    }
    onUpdateProfile(updated);
  };

  const handleAddWater = () => {
    setWaterMl(prev => Math.min(waterGoal, prev + 250));
  };

  const handleResetWater = () => {
    setWaterMl(0);
  };

  const waterPercent = Math.min(100, (waterMl / waterGoal) * 100);

  return (
    <div id="profile-screen" className="flex flex-col h-full bg-[#111317] text-white overflow-hidden relative">
      <AnimatePresence mode="wait">
        
        {/* MAIN PROFILE VIEW */}
        {!activeSubScreen && (
          <motion.div 
            key="main-profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col h-full overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f222a] shrink-0 bg-[#15181e]">
              <span className="text-xs font-bold text-gray-400 font-sans tracking-widest">{t.profile.toUpperCase()}</span>
              <button 
                onClick={() => setActiveSubScreen('notifications')}
                className="p-1.5 rounded-lg bg-[#1a1d24] text-gray-400 hover:text-white border border-[#232731]"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>

            {/* Hero Profile Info */}
            <div className="px-4 pt-4 pb-2 shrink-0">
              <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-4 flex flex-col items-center text-center">
                {/* Avatar frame */}
                <div className="relative mb-2.5">
                  <div className="w-14 h-14 rounded-full border-2 border-[#76e2a1] overflow-hidden">
                    <img 
                      src={profile.avatar} 
                      alt={profile.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-[#76e2a1] text-[#111317] text-[9px] font-black font-mono w-4.5 h-4.5 flex items-center justify-center rounded-full border border-[#1a1d24]">
                    12
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white font-sans">{profile.name}</h3>
                <span className="text-[10px] text-[#76e2a1] font-semibold font-sans mt-0.5">{t.level}</span>

                {/* XP Progress Bar */}
                <div className="w-full mt-3">
                  <div className="flex justify-between items-baseline text-[9px] text-gray-500 font-mono mb-1">
                    <span>{profile.xp} XP</span>
                    <span>Level 13 at {profile.xpNextLevel} XP</span>
                  </div>
                  <div className="h-1 bg-[#232731] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#76e2a1] to-[#62cb8d] rounded-full"
                      style={{ width: `${(profile.xp / profile.xpNextLevel) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Biometrics row */}
            <div className="grid grid-cols-3 gap-2 px-4 py-1 shrink-0">
              {/* Weight Card */}
              <button
                onClick={() => setEditingField(prev => prev === 'weight' ? null : 'weight')}
                className={`border rounded-xl p-2.5 text-center transition-all cursor-pointer ${
                  editingField === 'weight'
                    ? 'bg-[#1e222b] border-[#76e2a1]'
                    : 'bg-[#1a1d24] border-[#232731]'
                }`}
              >
                <span className="text-[9px] text-gray-400 font-sans block flex items-center justify-center space-x-1">
                  <span>{lang === 'en' ? 'Weight' : 'ទម្ងន់'}</span>
                  <span className="text-[8px] text-[#76e2a1] font-bold">✎</span>
                </span>
                <span className="text-xs font-bold font-mono text-white mt-1 block">
                  {profile.weightKg.toFixed(1)} <span className="text-[8px] text-gray-500 font-normal">kg</span>
                </span>
              </button>

              {/* Height Card */}
              <button
                onClick={() => setEditingField(prev => prev === 'height' ? null : 'height')}
                className={`border rounded-xl p-2.5 text-center transition-all cursor-pointer ${
                  editingField === 'height'
                    ? 'bg-[#1e222b] border-[#76e2a1]'
                    : 'bg-[#1a1d24] border-[#232731]'
                }`}
              >
                <span className="text-[9px] text-gray-400 font-sans block flex items-center justify-center space-x-1">
                  <span>{lang === 'en' ? 'Height' : 'កម្ពស់'}</span>
                  <span className="text-[8px] text-[#76e2a1] font-bold">✎</span>
                </span>
                <span className="text-xs font-bold font-mono text-white mt-1 block">
                  {profile.heightCm} <span className="text-[8px] text-gray-500 font-normal">cm</span>
                </span>
              </button>

              {/* Age Card */}
              <button
                onClick={() => setEditingField(prev => prev === 'age' ? null : 'age')}
                className={`border rounded-xl p-2.5 text-center transition-all cursor-pointer ${
                  editingField === 'age'
                    ? 'bg-[#1e222b] border-[#76e2a1]'
                    : 'bg-[#1a1d24] border-[#232731]'
                }`}
              >
                <span className="text-[9px] text-gray-400 font-sans block flex items-center justify-center space-x-1">
                  <span>{lang === 'en' ? 'Age' : 'អាយុ'}</span>
                  <span className="text-[8px] text-[#76e2a1] font-bold">✎</span>
                </span>
                <span className="text-xs font-bold font-mono text-white mt-1 block">
                  {profile.age} <span className="text-[8px] text-gray-500 font-normal">{lang === 'en' ? 'yrs' : 'ឆ្នាំ'}</span>
                </span>
              </button>
            </div>

            {/* Dynamic Body Tuning Drawer */}
            {editingField && (
              <div className="px-4 py-1">
                <div className="bg-[#1e222b] border border-[#76e2a1]/40 rounded-xl p-3 shadow-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-bold text-[#76e2a1] uppercase font-mono tracking-wider">
                      {editingField === 'weight' && (lang === 'en' ? 'TUNE WEIGHT' : 'សម្រួលទម្ងន់ខ្លួន')}
                      {editingField === 'height' && (lang === 'en' ? 'TUNE HEIGHT' : 'សម្រួលកម្ពស់')}
                      {editingField === 'age' && (lang === 'en' ? 'TUNE AGE' : 'សម្រួលអាយុ')}
                    </span>
                    <button onClick={() => setEditingField(null)} className="text-[9px] text-[#76e2a1] font-black hover:underline">
                      {lang === 'en' ? 'DONE' : 'រួចរាល់'}
                    </button>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button onClick={() => handleStepValue(-1)} className="w-9 h-9 rounded-lg bg-[#111317] text-[#76e2a1] font-bold text-lg border border-[#232731]">-</button>
                    <div className="flex-1 text-center py-1.5 bg-[#111317] rounded-lg border border-[#232731]">
                      <span className="text-sm font-bold font-mono text-white">
                        {editingField === 'weight' && `${profile.weightKg.toFixed(1)} kg`}
                        {editingField === 'height' && `${profile.heightCm} cm`}
                        {editingField === 'age' && `${profile.age} ${lang === 'en' ? 'yrs' : 'ឆ្នាំ'}`}
                      </span>
                    </div>
                    <button onClick={() => handleStepValue(1)} className="w-9 h-9 rounded-lg bg-[#111317] text-[#76e2a1] font-bold text-lg border border-[#232731]">+</button>
                  </div>
                </div>
              </div>
            )}

            {/* General App Settings Menu (Image 1 Layout!) */}
            <div className="px-4 py-2 shrink-0">
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block mb-2 px-1">
                {lang === 'en' ? 'APP SETTINGS' : 'ការកំណត់កម្មវិធី'}
              </span>
              
              <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl overflow-hidden divide-y divide-[#1f222a]">
                
                {/* 1. Notification Settings */}
                <button 
                  onClick={() => setActiveSubScreen('notifications')}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center space-x-3 text-xs text-white">
                    <Bell className="w-4 h-4 text-gray-400" />
                    <span>{lang === 'en' ? 'Notification Settings' : 'ការកំណត់ការជូនដំណឹង'}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>

                {/* 2. Languages */}
                <button 
                  onClick={() => setActiveSubScreen('languages')}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center space-x-3 text-xs text-white">
                    <Globe className="w-4 h-4 text-gray-400" />
                    <div className="flex flex-col">
                      <span>{lang === 'en' ? 'Languages' : 'ភាសា'}</span>
                      <span className="text-[8px] text-gray-500 font-mono mt-0.5">{selectedLangItem}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>

                {/* 3. FAQ */}
                <button 
                  onClick={() => setActiveSubScreen('faq')}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center space-x-3 text-xs text-white">
                    <HelpCircle className="w-4 h-4 text-gray-400" />
                    <span>{lang === 'en' ? 'FAQ' : 'សំណួរញឹកញាប់'}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>

                {/* 4. Privacy Policy */}
                <button 
                  onClick={() => setActiveSubScreen('privacy')}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center space-x-3 text-xs text-white">
                    <Shield className="w-4 h-4 text-gray-400" />
                    <span>{lang === 'en' ? 'Privacy Policy' : 'គោលការណ៍ឯកជនភាព'}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>

                {/* 5. Terms & Conditions */}
                <button 
                  onClick={() => setActiveSubScreen('terms')}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center space-x-3 text-xs text-white">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <span>{lang === 'en' ? 'Terms & Conditions' : 'លក្ខខណ្ឌប្រើប្រាស់'}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>

                {/* 6. Log Out */}
                <button 
                  onClick={() => setShowLogOutDialog(true)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center space-x-3 text-xs text-red-400">
                    <LogOut className="w-4 h-4 text-red-400/85" />
                    <span className="font-bold">{lang === 'en' ? 'Log Out' : 'ចាកចេញពីគណនី'}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-red-500/50" />
                </button>

              </div>
            </div>

            {/* Hydration Tracker */}
            <div className="px-4 py-2 pb-24 shrink-0">
              <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-4">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h4 className="text-xs font-bold text-white font-sans flex items-center space-x-1">
                      <DropIcon className="w-3.5 h-3.5 text-blue-400 fill-current" />
                      <span>{t.waterTracker}</span>
                    </h4>
                  </div>
                  <button onClick={handleResetWater} className="text-[9px] text-red-400 font-bold hover:underline">
                    {t.reset}
                  </button>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="relative w-10 h-20 bg-[#232731] border border-gray-600 rounded-b-xl rounded-t overflow-hidden flex flex-col justify-end">
                    <div className="w-full bg-blue-500" style={{ height: `${waterPercent}%` }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[10px] font-mono font-black text-white mix-blend-difference">{Math.round(waterPercent)}%</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="text-xs font-mono font-bold text-white">
                      {waterMl} <span className="text-[9px] font-normal text-gray-400">/ {waterGoal} mL</span>
                    </div>
                    <button 
                      onClick={handleAddWater} 
                      className="py-1 px-3 bg-blue-500/15 text-blue-400 text-[10px] font-bold rounded-lg border border-blue-500/30 hover:bg-blue-500/25"
                    >
                      +250 mL
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SUB-SCREEN 1: NOTIFICATION SETTINGS */}
        {activeSubScreen === 'notifications' && (
          <motion.div
            key="sub-notifications"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="flex flex-col h-full overflow-y-auto pb-20"
          >
            <div className="px-4 py-3.5 border-b border-[#1f222a] flex items-center bg-[#15181e]">
              <button onClick={() => setActiveSubScreen(null)} className="p-1 text-gray-400 hover:text-white mr-2">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-sm font-bold text-white">{lang === 'en' ? 'Notifications Settings' : 'ការកំណត់ការជូនដំណឹង'}</h3>
            </div>

            <div className="p-4 space-y-4">
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block px-1">
                Special tips and offers
              </span>

              <div className="space-y-3 bg-[#1a1d24] border border-[#232731] rounded-2xl p-4">
                {/* Switch Push */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">Push Notification</span>
                    <span className="text-[9px] text-gray-500 block mt-0.5">Receive instant alerts on sports results</span>
                  </div>
                  <button 
                    onClick={() => setNotifPush(!notifPush)}
                    className={`w-10 h-5 rounded-full transition-colors relative flex items-center px-0.5 ${notifPush ? 'bg-[#76e2a1]' : 'bg-gray-700'}`}
                  >
                    <span className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${notifPush ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Email Toggle */}
                <div className="flex items-center justify-between border-t border-[#1f222a] pt-3">
                  <div>
                    <span className="text-xs font-bold text-white block">Email Notification</span>
                    <span className="text-[9px] text-gray-500 block mt-0.5">Receive digests and nutrition summaries</span>
                  </div>
                  <button 
                    onClick={() => setNotifEmail(!notifEmail)}
                    className={`w-10 h-5 rounded-full transition-colors relative flex items-center px-0.5 ${notifEmail ? 'bg-[#76e2a1]' : 'bg-gray-700'}`}
                  >
                    <span className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${notifEmail ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>

              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block px-1">
                Reminders
              </span>

              <div className="space-y-3 bg-[#1a1d24] border border-[#232731] rounded-2xl p-4">
                {/* Activity Switch */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">Activity Alert</span>
                    <span className="text-[9px] text-gray-500 block mt-0.5">Daily reminder to record workouts and body weight</span>
                  </div>
                  <button 
                    onClick={() => setNotifActivity(!notifActivity)}
                    className={`w-10 h-5 rounded-full transition-colors relative flex items-center px-0.5 ${notifActivity ? 'bg-[#76e2a1]' : 'bg-gray-700'}`}
                  >
                    <span className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${notifActivity ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Reminders Toggle */}
                <div className="flex items-center justify-between border-t border-[#1f222a] pt-3">
                  <div>
                    <span className="text-xs font-bold text-white block">Email Reminder</span>
                    <span className="text-[9px] text-gray-500 block mt-0.5">Weekly motivation and custom program insights</span>
                  </div>
                  <button 
                    onClick={() => setNotifReminders(!notifReminders)}
                    className={`w-10 h-5 rounded-full transition-colors relative flex items-center px-0.5 ${notifReminders ? 'bg-[#76e2a1]' : 'bg-gray-700'}`}
                  >
                    <span className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${notifReminders ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SUB-SCREEN 2: LANGUAGES (Image 1 Layout!) */}
        {activeSubScreen === 'languages' && (
          <motion.div
            key="sub-languages"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="flex flex-col h-full overflow-y-auto pb-20"
          >
            <div className="px-4 py-3.5 border-b border-[#1f222a] flex items-center bg-[#15181e]">
              <button onClick={() => setActiveSubScreen(null)} className="p-1 text-gray-400 hover:text-white mr-2">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-sm font-bold text-white">{lang === 'en' ? 'Languages' : 'ភាសា'}</h3>
            </div>

            {/* Language search mockup */}
            <div className="px-4 pt-3.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-3" />
                <input 
                  type="text" 
                  placeholder="Search languages..." 
                  className="w-full bg-[#1a1d24] text-xs text-white pl-9 pr-4 py-2 rounded-xl border border-[#232731] focus:outline-none"
                />
              </div>
            </div>

            {/* List with checkboxes matching Image 1 */}
            <div className="p-4">
              <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl overflow-hidden divide-y divide-[#1f222a]">
                {[
                  { name: 'Indonesian', code: 'id', flag: '🇮🇩' },
                  { name: 'English (US)', code: 'en', flag: '🇺🇸' },
                  { name: 'Italy', code: 'it', flag: '🇮🇹' },
                  { name: 'France', code: 'fr', flag: '🇫🇷' },
                  { name: 'Germany', code: 'de', flag: '🇩🇪' },
                  { name: 'Japanese', code: 'ja', flag: '🇯🇵' },
                  { name: 'Swedish', code: 'sv', flag: '🇸🇪' },
                  { name: 'Russian', code: 'ru', flag: '🇷🇺' }
                ].map(item => {
                  const isSelected = selectedLangItem === item.name;
                  return (
                    <button
                      key={item.name}
                      onClick={() => {
                        setSelectedLangItem(item.name);
                        // Also trigger prototype language sync if English/Indo/etc map to English/Khmer
                        if (item.code === 'en') onToggleLanguage('en');
                        else onToggleLanguage('kh'); // fallback to Khmer for demo purposes
                      }}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors text-left"
                    >
                      <div className="flex items-center space-x-3 text-xs text-white">
                        <span>{item.flag}</span>
                        <span>{item.name}</span>
                      </div>
                      <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'bg-[#76e2a1] border-[#76e2a1]' : 'border-gray-600'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 text-[#111317] stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* SUB-SCREEN 3: FAQ (Image 1 Layout!) */}
        {activeSubScreen === 'faq' && (
          <motion.div
            key="sub-faq"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="flex flex-col h-full overflow-y-auto pb-20"
          >
            <div className="px-4 py-3.5 border-b border-[#1f222a] flex items-center bg-[#15181e]">
              <button onClick={() => setActiveSubScreen(null)} className="p-1 text-gray-400 hover:text-white mr-2">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-sm font-bold text-white">{lang === 'en' ? 'FAQ' : 'សំណួរញឹកញាប់'}</h3>
            </div>

            {/* Glowing Search Bar banner */}
            <div className="bg-gradient-to-b from-[#16191f] to-[#111317] p-5 border-b border-[#1f222a] text-center">
              <h4 className="text-sm font-black text-[#76e2a1] uppercase tracking-wide">How can we help?</h4>
              <p className="text-[10px] text-gray-500 mt-1">A fully functional sports search system</p>
              
              <div className="relative mt-4">
                <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
                <input 
                  type="text" 
                  value={faqSearchQuery}
                  onChange={(e) => setFaqSearchQuery(e.target.value)}
                  placeholder="Search FAQ topics..." 
                  className="w-full bg-[#1a1d24] text-xs text-white pl-9 pr-4 py-2.5 rounded-xl border border-[#232731] focus:outline-none focus:border-[#76e2a1]"
                />
              </div>
            </div>

            {/* Frequent questions accordion list */}
            <div className="p-4 space-y-3">
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block px-1">
                Frequent Questions
              </span>

              {FAQ_LIST.filter(item => 
                item.q.toLowerCase().includes(faqSearchQuery.toLowerCase()) || 
                item.qKh.includes(faqSearchQuery)
              ).map((faq, idx) => {
                const isOpen = expandedFaqIndex === idx;
                return (
                  <div 
                    key={idx}
                    className="bg-[#1a1d24] border border-[#232731] rounded-2xl overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setExpandedFaqIndex(isOpen ? null : idx)}
                      className="w-full p-4 flex items-start justify-between text-left"
                    >
                      <span className="text-xs font-bold text-white leading-tight font-sans">
                        {idx + 1}. {lang === 'en' ? faq.q : faq.qKh}
                      </span>
                      <span className="text-[#76e2a1] font-black font-mono text-xs ml-2">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-4 pb-4 border-t border-[#1f222a]/50 pt-2 bg-[#111317]/40"
                        >
                          <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
                            {lang === 'en' ? faq.a : faq.aKh}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* SUB-SCREEN 4: PRIVACY POLICY */}
        {activeSubScreen === 'privacy' && (
          <motion.div
            key="sub-privacy"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="flex flex-col h-full overflow-y-auto pb-20"
          >
            <div className="px-4 py-3.5 border-b border-[#1f222a] flex items-center bg-[#15181e]">
              <button onClick={() => setActiveSubScreen(null)} className="p-1 text-gray-400 hover:text-white mr-2">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-sm font-bold text-white">{lang === 'en' ? 'Privacy Policy' : 'គោលការណ៍ឯកជនភាព'}</h3>
            </div>
            <div className="p-4 space-y-3.5 text-[10px] text-gray-400 leading-relaxed font-sans">
              <h4 className="text-white font-extrabold uppercase">1. Information We Collect</h4>
              <p>We log your biometric profiles (weight, height, metabolic rate calculations) and calorie counts only to provide precise athletic tracking. No health data is shared or sold.</p>
              <h4 className="text-white font-extrabold uppercase">2. Local Storage</h4>
              <p>All temporary food and sets entries are kept local for your secure performance optimization.</p>
            </div>
          </motion.div>
        )}

        {/* SUB-SCREEN 5: TERMS */}
        {activeSubScreen === 'terms' && (
          <motion.div
            key="sub-terms"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="flex flex-col h-full overflow-y-auto pb-20"
          >
            <div className="px-4 py-3.5 border-b border-[#1f222a] flex items-center bg-[#15181e]">
              <button onClick={() => setActiveSubScreen(null)} className="p-1 text-gray-400 hover:text-white mr-2">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-sm font-bold text-white">{lang === 'en' ? 'Terms & Conditions' : 'លក្ខខណ្ឌប្រើប្រាស់'}</h3>
            </div>
            <div className="p-4 space-y-3.5 text-[10px] text-gray-400 leading-relaxed font-sans">
              <h4 className="text-white font-extrabold uppercase">1. Acceptable Use</h4>
              <p>This prototype demonstrates dual language Khmer and English features for athletic guidance. Do not use for actual medical diagnoses.</p>
              <h4 className="text-white font-extrabold uppercase">2. Disclaimers</h4>
              <p>The biomechanical kinetic models represent estimates. Always consult a health professional before lifting heavy loads.</p>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* VIEW 5: BEAUTIFUL SAD EMOJI LOG OUT DIALOGUE (Image 1 Layout!) */}
      <AnimatePresence>
        {showLogOutDialog && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.85, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 15 }}
              transition={{ type: "spring", damping: 14 }}
              className="bg-[#1a1d24] border border-[#232731] rounded-3xl p-6 max-w-sm w-full flex flex-col items-center shadow-2xl relative"
            >
              {/* Crying Emoji as shown in settings illustration */}
              <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-3xl mb-4 select-none animate-pulse">
                😢
              </div>

              <h3 className="text-base font-black font-sans tracking-tight text-white uppercase mb-1">
                {lang === 'en' ? 'Are you sure?' : 'តើអ្នកប្រាកដទេ?'}
              </h3>
              
              <p className="text-[10px] text-gray-400 font-sans leading-relaxed mb-6 max-w-[200px]">
                {lang === 'en' 
                  ? "You'll need to login again to keep using the application" 
                  : "លោកអ្នកនឹងត្រូវចូលគណនីម្តងទៀត ដើម្បីបន្តប្រើប្រាស់កម្មវិធីនេះ"}
              </p>

              {/* Actions */}
              <div className="flex flex-col space-y-2.5 w-full">
                <button
                  onClick={() => setShowLogOutDialog(false)}
                  className="w-full py-2.5 bg-[#232731] hover:bg-gray-700 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  {lang === 'en' ? 'Cancel' : 'បោះបង់'}
                </button>
                <button
                  onClick={() => {
                    setShowLogOutDialog(false);
                    // trigger reset as a logout mockup
                    onUpdateProfile({
                      ...profile,
                      xp: 2450
                    });
                  }}
                  className="w-full py-2.5 bg-red-500 hover:bg-red-600 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  {lang === 'en' ? 'Log Out' : 'ចាកចេញ'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Star, 
  MessageSquare, 
  Calendar, 
  Wifi, 
  User, 
  Check, 
  Search, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Inbox, 
  ArrowRight,
  ShieldCheck,
  Award,
  Clock
} from 'lucide-react';
import { Language } from '../types';

interface GymsScreenProps {
  lang: Language;
  onOpenCoach: () => void;
}

const GYM_DATA = [
  {
    id: 'gym-1',
    name: '24 Hour Fitness',
    nameKh: 'ក្លឹបហាត់ប្រាណ ២៤ ម៉ោង',
    price: 89,
    rating: 5.0,
    reviews: 240,
    distance: '3 KM near you',
    distanceKh: '៣ គីឡូម៉ែត្រពីអ្នក',
    image: '/src/assets/images/bench_press_angle_1783130124104.jpg', // we can reuse athlete images
    coach: 'Michael Jawir',
    offers: [
      { id: 'off-1', name: 'Bathroom', nameKh: 'បន្ទប់ទឹក' },
      { id: 'off-2', name: 'Lockers', nameKh: 'ទូដាក់អីវ៉ាន់' },
      { id: 'off-3', name: 'Showers', nameKh: 'កន្លែងងូតទឹក' },
      { id: 'off-4', name: 'Free Wifi', nameKh: 'វ៉ាយហ្វាយឥតគិតថ្លៃ' }
    ],
    chatHistory: [
      { id: 'm1', sender: 'user', text: "I'm interested in signing up for a gym membership. Can you tell me more about the facilities and the membership options you offer?", time: "10:14 AM" },
      { id: 'm2', sender: 'gym', text: "Of course! Welcome to our gym. We have a wide range of facilities here, including a fully equipped fitness area with cardio machines, weightlifting equipment, and a dedicated area for functional training. We also have group fitness classes, personal training sessions, and even a sauna and steam room for relaxation after your workout.", time: "10:15 AM" },
      { id: 'm3', sender: 'user', text: "That sounds great! What about the membership options? I'm looking for something that fits my budget and workout needs.", time: "10:16 AM" }
    ]
  },
  {
    id: 'gym-2',
    name: 'FitSphere Fitness Center',
    nameKh: 'មជ្ឈមណ្ឌលហាត់ប្រាណ ហ្វីតស្វារ',
    price: 99,
    rating: 4.8,
    reviews: 185,
    distance: '5 KM near you',
    distanceKh: '៥ គីឡូម៉ែត្រពីអ្នក',
    image: '/src/assets/images/incline_dumbbell_press_1783130460472.jpg',
    coach: 'Sarah Jenkins',
    offers: [
      { id: 'off-1', name: 'Pool', nameKh: 'អាងហែលទឹក' },
      { id: 'off-2', name: 'Lockers', nameKh: 'ទូដាក់អីវ៉ាន់' },
      { id: 'off-3', name: 'Juice Bar', nameKh: 'បារទឹកផ្លែឈើ' },
      { id: 'off-4', name: 'Free Wifi', nameKh: 'វ៉ាយហ្វាយឥតគិតថ្លៃ' }
    ],
    chatHistory: [
      { id: 'm1', sender: 'gym', text: "Hello Dave! Welcome to FitSphere. We have a special package of $99/month this March. Would you like a free tour?", time: "Yesterday" }
    ]
  },
  {
    id: 'gym-3',
    name: 'PeakPulse Gym',
    nameKh: 'ក្លឹបហាត់ប្រាណ ភីកផាលស៍',
    price: 110,
    rating: 4.9,
    reviews: 132,
    distance: '6 KM near you',
    distanceKh: '៦ គីឡូម៉ែត្រពីអ្នក',
    image: '/src/assets/images/decline_dumbbell_press_1783130475706.jpg',
    coach: 'Justin Levin',
    offers: [
      { id: 'off-1', name: 'Sauna', nameKh: 'បន្ទប់ស្ទីម' },
      { id: 'off-2', name: 'Lockers', nameKh: 'ទូដាក់អីវ៉ាន់' },
      { id: 'off-3', name: 'Boxing Ring', nameKh: 'សង្វៀនប្រដាល់' },
      { id: 'off-4', name: 'Free Wifi', nameKh: 'វ៉ាយហ្វាយឥតគិតថ្លៃ' }
    ],
    chatHistory: [
      { id: 'm1', sender: 'gym', text: "Of course! Welcome to our gym. Let us know if you want to book a trainer.", time: "2 Days ago" }
    ]
  }
];

const WORKOUT_PROGRAMS = [
  {
    id: 'prog-1',
    title: '5 Min Body Weight Burn: Your Second Strength Class',
    titleKh: 'លំហាត់ដុតបំផ្លាញជាតិខ្លាញ់ខ្លាំងរយៈពេល ៥ នាទី៖ ថ្នាក់ទី២ របស់អ្នក',
    coach: 'Justin Levin',
    duration: '6 mins',
    durationKh: '៦ នាទី',
    level: 'Beginner',
    levelKh: 'កម្រិតដំបូង',
    benefits: ['Body Strength', 'Core', 'Stability'],
    benefitsKh: ['កម្លាំងរាងកាយ', 'សាច់ដុំពោះ', 'លំនឹង'],
    music: 'Latin Pop, Dance',
    image: '/src/assets/images/cable_pec_flys_1783130488632.jpg'
  },
  {
    id: 'prog-2',
    title: 'Elite Cardio Core Circuit',
    titleKh: 'លំហាត់បេះដូង និងក្បាលពោះកម្រិតខ្ពស់',
    coach: 'Sarah Jenkins',
    duration: '15 mins',
    durationKh: '១៥ នាទី',
    level: 'Intermediate',
    levelKh: 'កម្រិតមធ្យម',
    benefits: ['Fat Loss', 'Stamina', 'HIIT'],
    benefitsKh: ['បញ្ចុះទម្ងន់', 'ស៊ូហត់', 'ដុតខ្លាញ់លឿន'],
    music: 'Electronic Dance Beats',
    image: '/src/assets/images/dumbbell_pullover_1783130501807.jpg'
  }
];

export default function GymsScreen({ lang, onOpenCoach }: GymsScreenProps) {
  const [selectedGym, setSelectedGym] = useState<typeof GYM_DATA[0] | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Package Selector states
  const [pricePlan, setPricePlan] = useState(60); // premium plan default slider
  const [selectedServices, setSelectedServices] = useState<string[]>(['Muscle Building']);
  const [selectedDate, setSelectedDate] = useState<number | null>(15); // Default 15th
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('7:00 AM');
  
  // Booking confirmation modal
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Active Chat input state within Gym Profile
  const [chatMessageInput, setChatMessageInput] = useState('');
  const [localChats, setLocalChats] = useState<Record<string, { sender: string; text: string; time: string }[]>>({});

  const filteredGyms = GYM_DATA.filter(g => 
    g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    g.nameKh.includes(searchQuery)
  );

  const toggleService = (srv: string) => {
    if (selectedServices.includes(srv)) {
      setSelectedServices(prev => prev.filter(x => x !== srv));
    } else {
      setSelectedServices(prev => [...prev, srv]);
    }
  };

  const handleSendMessage = () => {
    if (!chatMessageInput.trim() || !selectedGym) return;
    const gymId = selectedGym.id;
    const curTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user', text: chatMessageInput, time: curTime };
    
    setLocalChats(prev => {
      const history = prev[gymId] || selectedGym.chatHistory;
      return {
        ...prev,
        [gymId]: [...history, userMsg]
      };
    });
    setChatMessageInput('');

    // Simulate smart responses from trainer/gym
    setTimeout(() => {
      const reply = { 
        sender: 'gym', 
        text: lang === 'en' 
          ? "Excellent choice! That fits perfectly with our customizable schedule. You can complete your reservation directly by pressing the Reserve button above!"
          : "ពិតជាជម្រើសដ៏ល្អ! វាត្រូវនឹងកាលវិភាគដែលអាចបត់បែនបានរបស់យើង។ អ្នកអាចកក់ដោយផ្ទាល់ដោយចុចប៊ូតុងកក់ទុកខាងលើ!",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setLocalChats(prev => ({
        ...prev,
        [gymId]: [...(prev[gymId] || []), reply]
      }));
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-[#111317] text-white overflow-y-auto font-sans relative">
      <AnimatePresence mode="wait">
        
        {/* VIEW 1: DISCOVER GYM SPOT LIST */}
        {!selectedGym && (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col h-full"
          >
            {/* Header */}
            <div className="px-4 py-4 border-b border-[#1f222a]">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
                {lang === 'en' ? 'EXPLORE PLACES' : 'រុករកកន្លែងហាត់ប្រាណ'}
              </span>
              <h2 className="text-base font-black text-white font-sans tracking-tight">
                {lang === 'en' ? 'Discover Gym Spot' : 'ស្វែងរកក្លឹបហាត់ប្រាណ'}
              </h2>
            </div>

            {/* Search inputs */}
            <div className="px-4 pt-3">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'en' ? "Search gym spots..." : "ស្វែងរកក្លឹបហាត់..."}
                  className="w-full bg-[#1a1d24] text-xs text-white pl-9 pr-4 py-2.5 rounded-xl border border-[#232731] focus:border-[#76e2a1]/60 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Near for you list */}
            <div className="px-4 py-4">
              <span className="text-[10px] font-bold text-[#76e2a1] uppercase tracking-wider block mb-3">
                {lang === 'en' ? 'NEAR FOR YOU' : 'នៅជិតអ្នកបំផុត'}
              </span>

              <div className="space-y-3">
                {filteredGyms.map(gym => (
                  <motion.div
                    key={gym.id}
                    onClick={() => setSelectedGym(gym)}
                    whileTap={{ scale: 0.98 }}
                    className="bg-[#1a1d24] border border-[#232731] rounded-2xl overflow-hidden cursor-pointer hover:border-gray-700 transition-all flex flex-col"
                  >
                    <div className="h-28 relative">
                      <img 
                        src={gym.image} 
                        alt={gym.name}
                        className="w-full h-full object-cover opacity-75"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d24] to-transparent" />
                      
                      {/* Rating label overlay */}
                      <div className="absolute top-2.5 right-2.5 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-lg text-[9px] font-bold text-amber-400 flex items-center space-x-1">
                        <Star className="w-2.5 h-2.5 fill-current" />
                        <span>{gym.rating.toFixed(1)}</span>
                      </div>

                      {/* Distance label overlay */}
                      <div className="absolute bottom-2.5 left-2.5 text-[10px] text-[#76e2a1] font-mono font-bold flex items-center space-x-1 bg-black/40 px-2 py-0.5 rounded">
                        <MapPin className="w-3 h-3" />
                        <span>{lang === 'en' ? gym.distance : gym.distanceKh}</span>
                      </div>
                    </div>

                    <div className="p-3.5 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-white font-sans">{lang === 'en' ? gym.name : gym.nameKh}</h4>
                        <span className="text-[10px] text-gray-400 block mt-0.5">
                          {lang === 'en' ? `Coach: ${gym.coach}` : `គ្រូបង្វឹក៖ ${gym.coach}`}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-gray-500 uppercase font-mono block">
                          {lang === 'en' ? 'START FROM' : 'តម្លៃចាប់ពី'}
                        </span>
                        <span className="text-xs font-black text-[#76e2a1] font-mono">
                          ${gym.price}.00
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Elite workout program list */}
            <div className="px-4 pb-20">
              <div className="flex justify-between items-baseline mb-3">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                  {lang === 'en' ? 'WORKOUT PROGRAM' : 'កម្មវិធីហាត់ប្រាណ'}
                </span>
                <span className="text-[9px] text-[#76e2a1] font-bold hover:underline cursor-pointer">
                  {lang === 'en' ? 'See all' : 'មើលទាំងអស់'}
                </span>
              </div>

              <div className="space-y-3">
                {WORKOUT_PROGRAMS.map(prog => (
                  <div 
                    key={prog.id}
                    className="bg-[#1a1d24] border border-[#232731] rounded-2xl overflow-hidden p-3 flex space-x-3 items-center"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 relative">
                      <img 
                        src={prog.image} 
                        alt={prog.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[8px] font-bold uppercase px-1.5 py-0.2 bg-[#76e2a1]/15 text-[#76e2a1] rounded font-mono">
                        {lang === 'en' ? prog.level : prog.levelKh}
                      </span>
                      <h4 className="text-[10px] font-bold text-white font-sans mt-1 truncate">
                        {lang === 'en' ? prog.title : prog.titleKh}
                      </h4>
                      <p className="text-[9px] text-gray-400 font-sans mt-0.5">
                        {lang === 'en' ? `Coaches: ${prog.coach}` : `គ្រូបង្វឹក៖ ${prog.coach}`} • {lang === 'en' ? prog.duration : prog.durationKh}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: GYM DETAILS PROFILE & CHAT */}
        {selectedGym && !showBooking && (
          <motion.div
            key="details"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col h-full"
          >
            {/* Navigation back */}
            <div className="px-4 py-3 border-b border-[#1f222a] flex items-center justify-between bg-[#15181e]">
              <button 
                onClick={() => setSelectedGym(null)}
                className="text-xs text-gray-400 hover:text-white flex items-center space-x-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{lang === 'en' ? 'Explore' : 'ត្រឡប់'}</span>
              </button>
              <span className="text-xs font-bold text-white font-sans truncate max-w-[150px]">
                {lang === 'en' ? selectedGym.name : selectedGym.nameKh}
              </span>
              <div className="w-6 h-6" /> {/* Spacer */}
            </div>

            {/* Cover and details */}
            <div className="relative h-44">
              <img 
                src={selectedGym.image} 
                alt={selectedGym.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111317] to-transparent" />
              
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                <div>
                  <h3 className="text-base font-black text-white font-sans">
                    {lang === 'en' ? selectedGym.name : selectedGym.nameKh}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1.5 text-[10px] text-gray-300">
                    <span className="text-[#76e2a1] font-mono font-bold">{selectedGym.distance}</span>
                    <span className="text-gray-600">•</span>
                    <div className="flex items-center space-x-0.5 text-amber-400">
                      <Star className="w-2.5 h-2.5 fill-current" />
                      <span className="font-bold">{selectedGym.rating.toFixed(1)}</span>
                      <span className="text-gray-500">({selectedGym.reviews})</span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#76e2a1] text-[#111317] font-black font-mono text-xs px-2.5 py-1 rounded-lg">
                  ${selectedGym.price}/mo
                </div>
              </div>
            </div>

            {/* Coach & Offerings grid */}
            <div className="px-4 py-3.5 space-y-3.5">
              <div className="flex items-center space-x-3 bg-[#1a1d24] border border-[#232731] rounded-xl p-2.5">
                <div className="w-9 h-9 rounded-full bg-[#76e2a1]/20 flex items-center justify-center text-[#76e2a1] shrink-0 font-bold text-xs">
                  MJ
                </div>
                <div>
                  <span className="text-[8px] text-gray-500 font-mono block uppercase">Certified Trainer</span>
                  <span className="text-xs font-bold text-white block mt-0.5">{selectedGym.coach}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  {lang === 'en' ? 'WHAT THIS PLACE OFFERS' : 'អ្វីដែលទីកន្លែងនេះផ្តល់ជូន'}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {selectedGym.offers.map(off => (
                    <div 
                      key={off.id}
                      className="flex items-center space-x-2 p-2 rounded-xl bg-[#1a1d24]/70 border border-[#232731]/50 text-xs text-gray-300"
                    >
                      <Wifi className="w-3.5 h-3.5 text-[#76e2a1]" />
                      <span>{lang === 'en' ? off.name : off.nameKh}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Chat Tab */}
            <div className="px-4 py-2 border-t border-[#1f222a]/80 bg-[#16191f] flex-1 flex flex-col justify-between max-h-[220px]">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#232731]/50">
                <span className="text-[9px] font-bold text-[#76e2a1] uppercase tracking-wider flex items-center space-x-1">
                  <MessageSquare className="w-3 h-3 animate-pulse" />
                  <span>{lang === 'en' ? 'Trainer Chat Support' : 'ជជែកជាមួយគ្រូបង្វឹក'}</span>
                </span>
                <span className="text-[8px] font-mono text-gray-500">ONLINE</span>
              </div>

              {/* Message flow */}
              <div className="flex-1 overflow-y-auto py-2 space-y-2.5 pr-1 select-none">
                {(localChats[selectedGym.id] || selectedGym.chatHistory).map((msg, idx) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div 
                      key={idx} 
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl px-3 py-1.8 text-[10px] leading-relaxed font-sans ${
                        isUser 
                          ? 'bg-[#76e2a1] text-[#111317] rounded-tr-none' 
                          : 'bg-[#1a1d24] border border-[#232731] text-white rounded-tl-none'
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[7.5px] text-gray-500 font-mono mt-0.5 px-1">{msg.time}</span>
                    </div>
                  );
                })}
              </div>

              {/* Chat Send panel */}
              <div className="flex space-x-1.5 pt-1.5 border-t border-[#232731]/50">
                <input 
                  type="text" 
                  value={chatMessageInput}
                  onChange={(e) => setChatMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendMessage();
                  }}
                  placeholder={lang === 'en' ? "Ask about membership..." : "សួរអំពីសមាជិកភាព..."}
                  className="flex-1 bg-[#111317] border border-[#232731] rounded-xl px-3 py-1.5 text-[10px] text-white focus:outline-none focus:border-[#76e2a1]/60"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-3 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] font-bold text-[10px] rounded-xl transition-colors active:scale-95"
                >
                  Send
                </button>
              </div>
            </div>

            {/* "Where you will be" Map preview */}
            <div className="px-4 py-3.5 bg-[#111317]">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                {lang === 'en' ? 'WHERE YOU WILL BE' : 'ទីតាំងរបស់ក្លឹប'}
              </span>
              <div className="w-full h-24 bg-[#0a0c10] border border-[#232731] rounded-2xl relative overflow-hidden flex items-center justify-center">
                {/* Simulated Grid map design */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(118,226,161,0.02)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(118,226,161,0.02)_1px,_transparent_1px)] bg-[size:10px_10px]" />
                
                {/* Map Route paths */}
                <svg viewBox="0 0 300 100" className="absolute inset-0 w-full h-full opacity-35">
                  <path d="M 30 10 Q 120 40 180 20 T 270 90" fill="none" stroke="#232731" strokeWidth={3} />
                  <path d="M 10 70 C 100 80 150 20 290 30" fill="none" stroke="#76e2a1" strokeWidth={1} strokeDasharray="3 3" />
                  <circle cx={150} cy={50} r={40} fill="none" stroke="#76e2a1" strokeWidth={0.5} opacity={0.3} />
                </svg>

                {/* Pulsing Active spot coordinate pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="relative">
                    <span className="absolute w-4 h-4 bg-[#76e2a1]/40 rounded-full animate-ping -left-0.5 -top-0.5" />
                    <div className="w-3 h-3 bg-[#76e2a1] rounded-full border border-[#111317] shadow-lg flex items-center justify-center z-10">
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                  </div>
                  <span className="bg-[#1a1d24]/90 border border-[#76e2a1]/30 rounded-md px-1.5 py-0.5 text-[7px] font-mono text-[#76e2a1] mt-1 whitespace-nowrap">
                    24H FITNESS (3.0 KM)
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Reserve Button */}
            <div className="p-4 bg-[#15181e] border-t border-[#1f222a] flex items-center justify-between">
              <div className="font-mono">
                <span className="text-[8px] text-gray-500 block uppercase">{lang === 'en' ? 'MEMBERSHIP' : 'សមាជិកភាព'}</span>
                <span className="text-xs font-bold text-white">${selectedGym.price}/mo</span>
              </div>
              <button
                onClick={() => setShowBooking(true)}
                className="px-6 py-2.5 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow-lg shadow-[#76e2a1]/10 transition-colors"
              >
                <span>{lang === 'en' ? 'Reserve' : 'កក់ទុក'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* VIEW 3: SELECT WORKOUT SCHEDULE / BOOK APPOINTMENT */}
        {selectedGym && showBooking && (
          <motion.div
            key="booking"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col h-full justify-between"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[#1f222a] flex items-center justify-between bg-[#15181e]">
              <button 
                onClick={() => setShowBooking(false)}
                className="text-xs text-gray-400 hover:text-white flex items-center space-x-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{lang === 'en' ? 'Back' : 'ថយក្រោយ'}</span>
              </button>
              <span className="text-xs font-black text-white font-sans">
                {lang === 'en' ? 'Select Workout Schedule' : 'ជ្រើសរើសកាលវិភាគ'}
              </span>
              <div className="w-6 h-6" />
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Premium Plan Slider Selector as shown in Image 2 */}
              <div className="bg-[#1a1d24] border border-[#232731] rounded-2xl p-4">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    {lang === 'en' ? 'Selection Package' : 'កញ្ចប់សេវាកម្ម'}
                  </span>
                  <span className="text-xs font-black text-[#76e2a1] font-mono">
                    ${pricePlan} <span className="text-[9px] text-gray-400 font-normal">[{lang === 'en' ? 'Premium Plan' : 'គម្រោងពិសេស'}]</span>
                  </span>
                </div>
                
                {/* Real interactive slider */}
                <input 
                  type="range" 
                  min={20} 
                  max={200} 
                  step={10}
                  value={pricePlan} 
                  onChange={(e) => setPricePlan(Number(e.target.value))}
                  className="w-full accent-[#76e2a1] bg-[#111317] h-1.5 rounded-lg appearance-none cursor-pointer"
                />
                
                <div className="flex justify-between text-[8px] font-mono text-gray-500 mt-1">
                  <span>$20</span>
                  <span>$100</span>
                  <span>$200</span>
                </div>
              </div>

              {/* Service Selection checkboxes/grid */}
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2.5">
                  {lang === 'en' ? 'Services' : 'សេវាកម្ម'}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'Yoga & Flexibility', nameKh: 'យ៉ូហ្គា & ភាពបត់បែន', count: '10$' },
                    { name: 'Cardio Training', nameKh: 'ការហាត់បេះដូង', count: '15$' },
                    { name: 'Weight Loss Program', nameKh: 'កម្មវិធីសម្រកទម្ងន់', count: '25$' },
                    { name: 'Muscle Building', nameKh: 'ការបង្កើនសាច់ដុំ', count: '30$' }
                  ].map(srv => {
                    const isSelected = selectedServices.includes(srv.name);
                    return (
                      <button
                        key={srv.name}
                        onClick={() => toggleService(srv.name)}
                        className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                          isSelected 
                            ? 'bg-[#76e2a1]/10 border-[#76e2a1] text-[#76e2a1]' 
                            : 'bg-[#1a1d24] border-[#232731] hover:border-gray-700 text-white'
                        }`}
                      >
                        <span className="text-[10px] font-bold font-sans block leading-tight">
                          {lang === 'en' ? srv.name : srv.nameKh}
                        </span>
                        <div className="flex items-center justify-between mt-2 w-full">
                          <span className="text-[9px] text-gray-500 font-mono">+{srv.count}</span>
                          {isSelected && <Check className="w-3 h-3 text-[#76e2a1]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* September 2023 or March 2026 Calendar Month */}
              <div>
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    {lang === 'en' ? 'Available Days' : 'ថ្ងៃដែលអាចកក់បាន'}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-gray-300">
                    September 2023
                  </span>
                </div>

                {/* Legend colors */}
                <div className="flex space-x-3 text-[7.5px] font-mono text-gray-400 mb-2">
                  <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-[#76e2a1]" />
                    <span>Available</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span>Limited</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    <span>Booked</span>
                  </div>
                </div>

                {/* Calendar Days grid */}
                <div className="grid grid-cols-7 gap-1 bg-[#1a1d24] p-2 rounded-xl border border-[#232731] text-center text-[10px]">
                  {/* Calendar Headers */}
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                    <span key={d} className="text-[8px] font-bold text-gray-500 uppercase font-mono py-1">{d}</span>
                  ))}
                  
                  {/* Fill empty spots for alignment (September 2023 starts on Friday) */}
                  <span /> <span /> <span /> <span /> <span />
                  
                  {/* Sept Days 1 to 20 */}
                  {Array.from({ length: 20 }).map((_, i) => {
                    const dayNum = i + 1;
                    const isSelected = selectedDate === dayNum;
                    
                    // Specific statuses from Image 1 / Image 2
                    let statusColor = 'bg-[#76e2a1] text-[#111317]'; // Available
                    if (dayNum === 10 || dayNum === 11) {
                      statusColor = 'bg-amber-400/10 border border-amber-400/40 text-amber-400'; // Limited
                    } else if (dayNum === 7 || dayNum === 14 || dayNum === 15) {
                      statusColor = 'bg-red-400/15 border border-red-400/30 text-red-400/70'; // Booked
                    }

                    if (isSelected) {
                      statusColor = 'bg-[#76e2a1] text-[#111317] border-2 border-white ring-2 ring-[#76e2a1]/50';
                    }

                    return (
                      <button
                        key={dayNum}
                        onClick={() => {
                          // Prevent selecting already booked days
                          if (dayNum === 7 || dayNum === 14) return;
                          setSelectedDate(dayNum);
                        }}
                        className={`h-8 w-8 rounded-full flex items-center justify-center font-bold font-mono transition-all ${statusColor}`}
                      >
                        {dayNum}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots grid */}
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  {lang === 'en' ? 'Time Slots' : 'ម៉ោងហាត់ប្រាណ'}
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {['6:00 AM', '6:30 AM', '7:00 AM', '7:30 AM', '8:00 AM', '5:00 PM', '6:00 PM', '8:00 PM'].map(time => {
                    const isSelected = selectedTimeSlot === time;
                    return (
                      <button
                        key={time}
                        onClick={() => setSelectedTimeSlot(time)}
                        className={`py-2 rounded-lg text-[9px] font-mono font-bold text-center transition-all ${
                          isSelected 
                            ? 'bg-[#76e2a1] text-[#111317]' 
                            : 'bg-[#1a1d24] border border-[#232731] text-gray-400 hover:text-white'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Continue Reservation Button */}
            <div className="p-4 bg-[#15181e] border-t border-[#1f222a] flex flex-col space-y-2">
              <button
                onClick={() => {
                  setShowSuccessModal(true);
                }}
                className="w-full py-3 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] rounded-xl font-bold text-xs tracking-wider transition-colors active:scale-98 shadow-lg shadow-[#76e2a1]/15"
              >
                {lang === 'en' ? 'CONTINUE' : 'បន្ត'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIEW 4: APPOINTMENT SUCCESSFUL OVERLAY MODAL */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-[#111317]/95 flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="absolute top-1/4 w-72 h-72 bg-[#76e2a1]/10 rounded-full blur-3xl -z-10" />

            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              transition={{ type: "spring", damping: 15 }}
              className="bg-[#1a1d24] border border-[#232731] rounded-[28px] p-6 max-w-sm w-full flex flex-col items-center shadow-2xl relative"
            >
              {/* Crying/Smiling custom emoji feedback box */}
              <div className="w-16 h-16 rounded-full bg-[#76e2a1]/15 border border-[#76e2a1]/40 flex items-center justify-center text-3xl mb-4 select-none animate-bounce">
                😇
              </div>

              <h3 className="text-base font-black font-sans tracking-tight text-white uppercase mb-2">
                {lang === 'en' ? 'Appointment Successful!' : 'ការកក់ទុកទទួលបានជោគជ័យ!'}
              </h3>
              
              <p className="text-[10px] text-gray-400 font-sans leading-relaxed mb-5 max-w-[220px]">
                {lang === 'en' 
                  ? `Your elite pass for 24 Hour Fitness on Sep ${selectedDate || 15} at ${selectedTimeSlot} is locked!` 
                  : `សំបុត្ររបស់លោកអ្នកទៅកាន់ក្លឹប ២4 ម៉ោង នៅថ្ងៃទី ${selectedDate || 15} ខែកញ្ញា វេលាម៉ោង ${selectedTimeSlot} ត្រូវបានកក់ទុកជោគជ័យ!`}
              </p>

              {/* Booking receipt details box */}
              <div className="w-full bg-[#111317] border border-[#232731] rounded-2xl p-3.5 space-y-2 mb-6 text-left text-[9px] font-mono select-none">
                <div className="flex justify-between">
                  <span className="text-gray-500">GYM PLACE:</span>
                  <span className="text-white font-bold">{selectedGym?.name || '24 Hour Fitness'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">TRAINER:</span>
                  <span className="text-white font-bold">{selectedGym?.coach || 'Michael Jawir'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">SERVICES:</span>
                  <span className="text-[#76e2a1] font-bold truncate max-w-[130px]">
                    {selectedServices.join(', ') || 'General Admission'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">INVESTMENT:</span>
                  <span className="text-[#76e2a1] font-bold">${pricePlan}.00</span>
                </div>
              </div>

              {/* Action buttons */}
              <button
                onClick={() => {
                  setShowSuccessModal(false);
                  setShowBooking(false);
                  setSelectedGym(null); // return to lists
                }}
                className="w-full py-2.5 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] font-bold text-xs rounded-xl transition-colors"
              >
                {lang === 'en' ? 'Close' : 'បិទ'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

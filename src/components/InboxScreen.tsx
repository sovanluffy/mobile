import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronLeft, MessageSquare, Clock, ArrowLeft } from 'lucide-react';
import { Language } from '../types';

interface InboxScreenProps {
  lang: Language;
}

const INBOX_DATA = [
  {
    id: 'inb-1',
    sender: '24 Hour Fitness',
    senderKh: 'ក្លឹបហាត់ប្រាណ ២៤ ម៉ោង',
    text: "Of course! Welcome to our gym. We have a wide range...",
    textKh: "ពិតជាត្រឹមត្រូវ! សូមស្វាគមន៍មកកាន់ក្លឹបហាត់ប្រាណរបស់យើង...",
    time: "23:15",
    unread: true,
    avatar: '24H',
    history: [
      { sender: 'user', text: "I'm interested in signing up for a gym membership. Can you tell me more about the facilities and the membership options you offer?", time: "23:10" },
      { sender: 'gym', text: "Of course! Welcome to our gym. We have a wide range of facilities here, including a fully equipped fitness area with cardio machines, weightlifting equipment, and a dedicated area for functional training. We also have group fitness classes, personal training sessions, and even a sauna and steam room for relaxation after your workout.", time: "23:15" }
    ]
  },
  {
    id: 'inb-2',
    sender: 'FitSphere Fitness Center',
    senderKh: 'មជ្ឈមណ្ឌលហាត់ប្រាណ ហ្វីតស្វារ',
    text: "Of course! Welcome to our gym",
    textKh: "ពិតប្រាកដណាស់! សូមស្វាគមន៍មកកាន់ក្លឹបហាត់ប្រាណ",
    time: "22:10",
    unread: true,
    avatar: 'FS',
    history: [
      { sender: 'gym', text: "Hello Dave! Of course! Welcome to our gym. We offer elite personal training on the flat and incline press formats.", time: "22:10" }
    ]
  },
  {
    id: 'inb-3',
    sender: 'PeakPulse Gym',
    senderKh: 'ក្លឹបហាត់ប្រាណ ភីកផាលស៍',
    text: "Of course! Welcome to our gym",
    textKh: "ពិតប្រាកដណាស់! សូមស្វាគមន៍មកកាន់ក្លឹបហាត់ប្រាណ",
    time: "21:00",
    unread: false,
    avatar: 'PP',
    history: [
      { sender: 'gym', text: "Of course! Welcome to our gym. Let us know when you would like to book a free introductory coach session.", time: "21:00" }
    ]
  },
  {
    id: 'inb-4',
    sender: 'Wellness Hub',
    senderKh: 'មជ្ឈមណ្ឌលសុខភាព វែលណេស',
    text: "That sounds great!",
    textKh: "នោះពិតជាអស្ចារ្យណាស់!",
    time: "Yesterday",
    unread: false,
    avatar: 'WH',
    history: [
      { sender: 'user', text: "Can I log my breakfast directly into the app?", time: "Yesterday 11:00" },
      { sender: 'gym', text: "Yes! Use the Plan tab to track food, carbs, and proteins in real-time.", time: "Yesterday 11:15" },
      { sender: 'user', text: "That sounds great!", time: "Yesterday 11:20" }
    ]
  },
  {
    id: 'inb-5',
    sender: 'PulsePower',
    senderKh: 'ផលស៍ផៅវើ',
    text: "That sounds great!",
    textKh: "នោះពិតជាអស្ចារ្យណាស់!",
    time: "Nov 15",
    unread: false,
    avatar: 'PL',
    history: [
      { sender: 'gym', text: "Welcome to PulsePower! We specialize in HIIT, boxing, and strength routines.", time: "Nov 15" },
      { sender: 'user', text: "That sounds great!", time: "Nov 15 14:00" }
    ]
  }
];

export default function InboxScreen({ lang }: InboxScreenProps) {
  const [selectedChat, setSelectedChat] = useState<typeof INBOX_DATA[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [replyInput, setReplyInput] = useState('');
  const [customHistories, setCustomHistories] = useState<Record<string, { sender: string; text: string; time: string }[]>>({});

  const filteredInbox = INBOX_DATA.filter(item => 
    item.sender.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.senderKh.includes(searchQuery)
  );

  const handleSendReply = () => {
    if (!replyInput.trim() || !selectedChat) return;
    const chatId = selectedChat.id;
    const curTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = { sender: 'user', text: replyInput, time: curTime };

    setCustomHistories(prev => {
      const history = prev[chatId] || selectedChat.history;
      return {
        ...prev,
        [chatId]: [...history, newMsg]
      };
    });
    setReplyInput('');

    // Simulated reply back after 1s
    setTimeout(() => {
      const reply = {
        sender: 'gym',
        text: lang === 'en' 
          ? "We appreciate your response! Let's arrange a personal session to finalize details." 
          : "សូមអរគុណចំពោះការឆ្លើយតប! តោះរៀបចំវគ្គផ្ទាល់ខ្លួនមួយដើម្បីបញ្ចប់ព័ត៌មានលម្អិត។",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setCustomHistories(prev => ({
        ...prev,
        [chatId]: [...(prev[chatId] || []), reply]
      }));
    }, 1200);
  };

  const getChatHistory = (chat: typeof INBOX_DATA[0]) => {
    return customHistories[chat.id] || chat.history;
  };

  return (
    <div className="flex flex-col h-full bg-[#111317] text-white overflow-hidden font-sans">
      <AnimatePresence mode="wait">
        
        {/* LIST VIEW */}
        {!selectedChat ? (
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
                {lang === 'en' ? 'MESSAGES' : 'សារបញ្ជូន'}
              </span>
              <h2 className="text-base font-black text-white font-sans tracking-tight">
                {lang === 'en' ? 'Inbox' : 'ប្រអប់សារ'}
              </h2>
            </div>

            {/* Search */}
            <div className="px-4 pt-3">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'en' ? "Search message..." : "ស្វែងរកសារ..."}
                  className="w-full bg-[#1a1d24] text-xs text-white pl-9 pr-4 py-2.5 rounded-xl border border-[#232731] focus:border-[#76e2a1]/60 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Messages list */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 pb-24">
              {filteredInbox.map(item => (
                <div
                  key={item.id}
                  onClick={() => setSelectedChat(item)}
                  className="p-3 bg-[#1a1d24] hover:bg-[#1e222b] border border-[#232731]/70 rounded-2xl cursor-pointer flex items-center space-x-3 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-[#76e2a1]/10 border border-[#76e2a1]/20 flex items-center justify-center text-[#76e2a1] text-xs font-black shrink-0">
                    {item.avatar}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                      <h4 className="text-[11px] font-bold text-white truncate pr-2">
                        {lang === 'en' ? item.sender : item.senderKh}
                      </h4>
                      <span className="text-[8px] text-gray-500 font-mono shrink-0">{item.time}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 truncate mt-0.5">
                      {lang === 'en' ? item.text : item.textKh}
                    </p>
                  </div>

                  {item.unread && (
                    <span className="w-2 h-2 rounded-full bg-[#76e2a1] shrink-0 animate-pulse" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* CHAT DETAIL VIEW */
          <motion.div
            key="chat"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col h-full justify-between"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[#1f222a] flex items-center justify-between bg-[#15181e]">
              <button 
                onClick={() => setSelectedChat(null)}
                className="text-xs text-gray-400 hover:text-white flex items-center space-x-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'en' ? 'Back' : 'ថយក្រោយ'}</span>
              </button>
              <span className="text-xs font-black text-white font-sans max-w-[150px] truncate">
                {lang === 'en' ? selectedChat.sender : selectedChat.senderKh}
              </span>
              <div className="w-5 h-5 bg-[#76e2a1]/10 rounded-full flex items-center justify-center text-[10px] text-[#76e2a1] font-bold">
                ●
              </div>
            </div>

            {/* Conversation list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {getChatHistory(selectedChat).map((msg, idx) => {
                const isUser = msg.sender === 'user';
                return (
                  <div key={idx} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-[11px] leading-relaxed font-sans ${
                      isUser 
                        ? 'bg-[#76e2a1] text-[#111317] rounded-tr-none' 
                        : 'bg-[#1a1d24] border border-[#232731] text-white rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[7.5px] text-gray-500 font-mono mt-0.8 px-1.5">{msg.time}</span>
                  </div>
                );
              })}
            </div>

            {/* Input reply */}
            <div className="p-3 bg-[#15181e] border-t border-[#1f222a] flex space-x-2">
              <input 
                type="text"
                value={replyInput}
                onChange={(e) => setReplyInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendReply();
                }}
                placeholder={lang === 'en' ? "Write a reply..." : "សរសេរសារឆ្លើយតប..."}
                className="flex-1 bg-[#111317] border border-[#232731] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#76e2a1]/60"
              />
              <button
                onClick={handleSendReply}
                className="px-4 bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317] font-black text-xs rounded-xl active:scale-95 transition-transform"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

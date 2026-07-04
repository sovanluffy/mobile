/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Info, Plus, Minus, Check, Search, Sparkles } from 'lucide-react';
import { FoodItem, Language } from '../types';
import { FOOD_CATALOG } from '../data';
import { TRANSLATIONS } from '../translations';

interface AddBreakfastScreenProps {
  onBack: () => void;
  onAddFood: (
    name: string,
    brand: string,
    amount: number,
    calories: number,
    carbs: number,
    protein: number,
    fat: number,
    category: 'breakfast' | 'lunch' | 'dinner' | 'snacks'
  ) => void;
  lang: Language;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snacks';
}

export default function AddBreakfastScreen({ onBack, onAddFood, lang, category }: AddBreakfastScreenProps) {
  const t = TRANSLATIONS[lang];
  
  // Category tabs / pills state: initially set to the active logging category
  const [activeFilter, setActiveFilter] = useState<'all' | 'breakfast' | 'lunch' | 'dinner' | 'snacks'>(category);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);

  // Sync state if category prop changes
  useEffect(() => {
    setActiveFilter(category);
  }, [category]);

  // Filter catalog based on search & active filter
  const filteredCatalog = FOOD_CATALOG.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          food.brand.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (activeFilter === 'all') return true;
    return food.categories?.includes(activeFilter) ?? false;
  });

  const [selectedFood, setSelectedFood] = useState<FoodItem>(filteredCatalog[0] || FOOD_CATALOG[0]);
  const [amount, setAmount] = useState<number>(selectedFood.defaultAmount);

  // Auto-select first food when filter or search changes if current selection is not visible
  useEffect(() => {
    if (filteredCatalog.length > 0 && !filteredCatalog.some(f => f.id === selectedFood?.id)) {
      setSelectedFood(filteredCatalog[0]);
    }
  }, [activeFilter, searchQuery]);

  // Custom food fields
  const [customName, setCustomName] = useState('');
  const [customBrand, setCustomBrand] = useState('');
  const [customCalories, setCustomCalories] = useState<number>(100);
  const [customCarbs, setCustomCarbs] = useState<number>(10);
  const [customProtein, setCustomProtein] = useState<number>(10);
  const [customFat, setCustomFat] = useState<number>(5);

  const scrollRef = useRef<HTMLDivElement>(null);

  // Generate wheel values from 10 to 500
  const wheelValues: number[] = [];
  const maxVal = selectedFood.unit === 'g' && selectedFood.id === 'protein-shake' ? 100 : 500;
  const minVal = selectedFood.unit === 'g' && selectedFood.id === 'protein-shake' ? 10 : 30;
  const step = selectedFood.unit === 'g' && selectedFood.id === 'protein-shake' ? 5 : 10;

  for (let i = minVal; i <= maxVal; i += step) {
    wheelValues.push(i);
  }

  // Set the scroll position based on the amount selected whenever food changes
  useEffect(() => {
    setAmount(selectedFood.defaultAmount);
    setTimeout(() => {
      if (scrollRef.current) {
        const index = wheelValues.indexOf(selectedFood.defaultAmount);
        if (index !== -1) {
          scrollRef.current.scrollTop = index * 40;
        }
      }
    }, 50);
  }, [selectedFood]);

  // Handle manual scroll snapping to update amount
  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollTop = scrollRef.current.scrollTop;
      const index = Math.round(scrollTop / 40);
      if (index >= 0 && index < wheelValues.length) {
        const value = wheelValues[index];
        if (value !== amount) {
          setAmount(value);
        }
      }
    }
  };

  const selectValue = (val: number) => {
    const clamped = Math.min(maxVal, Math.max(minVal, val));
    setAmount(clamped);
    if (scrollRef.current) {
      const index = wheelValues.indexOf(clamped);
      if (index !== -1) {
        scrollRef.current.scrollTo({
          top: index * 40,
          behavior: 'smooth'
        });
      }
    }
  };

  // Proportional calculations based on selected catalog food
  const multiplier = amount / 100;
  const currentCalories = Math.round(selectedFood.calories * multiplier);
  const currentCarbs = parseFloat((selectedFood.carbs * multiplier).toFixed(1));
  const currentProtein = parseFloat((selectedFood.protein * multiplier).toFixed(1));
  const currentFat = parseFloat((selectedFood.fat * multiplier).toFixed(1));

  const handleAdd = () => {
    onAddFood(
      selectedFood.name,
      selectedFood.brand,
      amount,
      currentCalories,
      currentCarbs,
      currentProtein,
      currentFat,
      category
    );
  };

  const handleAddCustom = () => {
    if (!customName.trim()) return;
    onAddFood(
      customName,
      customBrand || "Custom Log",
      100,
      customCalories,
      customCarbs,
      customProtein,
      customFat,
      category
    );
  };

  const getFoodEmoji = (id: string) => {
    switch(id) {
      case 'almond-milk': return '🥛';
      case 'avocado-toast': return '🥑';
      case 'scrambled-eggs': return '🍳';
      case 'oatmeal-berries': return '🥣';
      case 'protein-shake': return '🥤';
      case 'greek-yogurt': return '🍨';
      case 'grilled-chicken': return '🍗';
      case 'banana': return '🍌';
      case 'grilled-salmon-plate': return '🍣';
      case 'mixed-green-salad': return '🥗';
      case 'steamed-sweet-potato': return '🍠';
      default: return '🍎';
    }
  };

  const getFoodImage = (id: string) => {
    switch(id) {
      case 'almond-milk': return '/src/assets/images/almond_milk_1783127605778.jpg';
      case 'avocado-toast': return '/src/assets/images/avocado_toast_1783133437060.jpg';
      case 'scrambled-eggs': return '/src/assets/images/scrambled_eggs_1783133446838.jpg';
      case 'oatmeal-berries': return '/src/assets/images/oatmeal_berries_1783133427279.jpg';
      case 'protein-shake': return '/src/assets/images/protein_shake_1783133457205.jpg';
      case 'greek-yogurt': return '/src/assets/images/greek_yogurt_1783133471480.jpg';
      case 'grilled-chicken': return '/src/assets/images/grilled_chicken_1783133481732.jpg';
      case 'banana': return '/src/assets/images/organic_banana_1783133491055.jpg';
      case 'grilled-salmon-plate': return '/src/assets/images/grilled_salmon_plate_1783133744992.jpg';
      case 'mixed-green-salad': return '/src/assets/images/mixed_green_salad_1783133773401.jpg';
      case 'steamed-sweet-potato': return '/src/assets/images/steamed_sweet_potato_1783133758364.jpg';
      default: return '/src/assets/images/oatmeal_berries_1783133427279.jpg';
    }
  };

  const mealTitle = t.addMealTitle.replace('{meal}', t[category] || category);

  return (
    <div id="add-breakfast-screen" className="flex flex-col h-full bg-bg-main text-text-main overflow-y-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-main/40 shrink-0">
        <button 
          id="btn-back-nutrition"
          onClick={onBack}
          className="p-1.5 rounded-lg bg-bg-card border border-border-main text-text-muted hover:text-text-main transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-sans font-semibold text-sm tracking-tight text-text-main capitalize">{mealTitle}</span>
        <button className="p-1.5 rounded-lg text-transparent pointer-events-none">
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Catalog Selector Panel */}
      {!showCustomForm ? (
        <div className="flex-1 flex flex-col overflow-y-auto pb-24">
          
          {/* Search Bar */}
          <div className="px-4 pt-3 pb-1">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input 
                type="text"
                placeholder={t.searchFood}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-bg-card border border-border-main text-xs font-sans text-text-main focus:outline-none focus:border-[#76e2a1] transition-colors"
              />
            </div>
          </div>

          {/* Locked Category Indicator to satisfy 'not show all food' instruction */}
          <div className="px-4 py-1.5 flex items-center justify-between select-none shrink-0">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
              {lang === 'kh' ? "ប្រភេទអាហារ៖" : "Active Meal Category:"}
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#76e2a1]/10 border border-[#76e2a1]/30 text-[#76e2a1] capitalize">
              ✨ {t[category] || category}
            </span>
          </div>

          {/* Catalog List */}
          <div className="px-4 py-1.5">
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-wider block mb-2">
              {t.selectFoodPrompt} ({filteredCatalog.length})
            </span>
            {filteredCatalog.length === 0 ? (
              <div className="text-center py-6 bg-bg-card rounded-2xl border border-border-main border-dashed">
                <p className="text-xs text-text-muted">{lang === 'kh' ? "រកមិនឃើញអាហារឡើយ" : "No matching food items found"}</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {filteredCatalog.map((food) => {
                  const isSelected = selectedFood?.id === food.id;
                  return (
                    <button
                      key={food.id}
                      onClick={() => setSelectedFood(food)}
                      className={`p-2 rounded-xl border text-left flex items-center space-x-2 transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-[#76e2a1]/10 border-[#76e2a1] text-[#76e2a1]'
                          : 'bg-bg-card border-border-main text-text-muted hover:border-border-main/80'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-bg-main border border-border-main flex items-center justify-center text-lg">
                        <img 
                          src={getFoodImage(food.id)} 
                          alt={food.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="truncate flex-1">
                        <span className="font-bold block text-xs truncate text-text-main leading-snug">{food.name}</span>
                        <span className="text-[10px] text-text-muted block truncate mt-0.5">{food.brand}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Dynamic Hero Image Card for Selected Food */}
          {selectedFood && (
            <>
              <div className="px-4 py-1.5">
                <div className="relative w-full h-32 rounded-xl overflow-hidden group border border-border-main">
                  <img 
                    src={getFoodImage(selectedFood.id)} 
                    alt={selectedFood.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-bg-main/20 to-transparent opacity-90" />
                  <div className="absolute bottom-2.5 left-3 z-10">
                    <h2 className="text-sm font-bold font-sans tracking-tight text-white">{selectedFood.name}</h2>
                    <p className="text-[9px] text-[#76e2a1] font-sans font-medium">{selectedFood.brand}</p>
                  </div>
                  <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-md rounded-full p-1 text-white">
                    <span className="text-sm">{getFoodEmoji(selectedFood.id)}</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats Macros */}
              <div className="px-4 py-1.5">
                <div className="grid grid-cols-4 gap-1.5">
                  <div className="bg-bg-card border border-border-main rounded-lg p-1.5 text-center">
                    <span className="text-[9px] text-text-muted font-sans block">Calories</span>
                    <span className="text-xs font-bold text-[#76e2a1] font-mono block">
                      {currentCalories} <span className="text-[8px] text-text-muted font-normal">kcal</span>
                    </span>
                  </div>

                  <div className="bg-bg-card border border-border-main rounded-lg p-1.5 text-center">
                    <span className="text-[9px] text-text-muted font-sans block">Carbs</span>
                    <span className="text-xs font-bold text-text-main font-mono block">
                      {currentCarbs} <span className="text-[8px] text-text-muted font-normal">g</span>
                    </span>
                  </div>

                  <div className="bg-bg-card border border-border-main rounded-lg p-1.5 text-center">
                    <span className="text-[9px] text-text-muted font-sans block">Protein</span>
                    <span className="text-xs font-bold text-text-main font-mono block">
                      {currentProtein} <span className="text-[8px] text-text-muted font-normal">g</span>
                    </span>
                  </div>

                  <div className="bg-bg-card border border-border-main rounded-lg p-1.5 text-center">
                    <span className="text-[9px] text-text-muted font-sans block">Fat</span>
                    <span className="text-xs font-bold text-text-main font-mono block">
                      {currentFat} <span className="text-[8px] text-text-muted font-normal">g</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Amount Picker Section */}
              <div className="px-4 py-1.5">
                <div className="bg-bg-card border border-border-main rounded-xl p-3 flex flex-col items-center">
                  <div className="flex items-center space-x-3 mb-1">
                    <button 
                      onClick={() => selectValue(amount - step)}
                      className="p-1.5 rounded-full bg-bg-hover text-text-main hover:opacity-85 transition-opacity"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <div className="flex items-baseline space-x-1">
                      <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          if (!isNaN(val)) selectValue(val);
                        }}
                        className="w-16 bg-transparent text-lg font-bold font-mono text-center text-[#76e2a1] focus:outline-none"
                      />
                      <span className="text-xs text-text-muted font-sans">{selectedFood.unit}</span>
                    </div>
                    <button 
                      onClick={() => selectValue(amount + step)}
                      className="p-1.5 rounded-full bg-bg-hover text-text-main hover:opacity-85 transition-opacity"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Scroll-Wheel */}
                  <div className="relative w-36 h-24 flex justify-center items-center overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-bg-card to-transparent z-10 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-bg-card to-transparent z-10 pointer-events-none" />
                    <div className="absolute top-[36px] bottom-[36px] left-0 right-0 border-y border-[#76e2a1]/30 bg-[#76e2a1]/3 pointer-events-none z-0 rounded" />

                    <div 
                      ref={scrollRef}
                      onScroll={handleScroll}
                      className="w-full h-full overflow-y-scroll snap-y snap-mandatory scrollbar-none py-8"
                      style={{ scrollBehavior: 'smooth' }}
                    >
                      {wheelValues.map((val) => {
                        const isSelected = val === amount;
                        return (
                          <div
                            key={val}
                            onClick={() => selectValue(val)}
                            className={`h-8 flex items-center justify-center snap-center cursor-pointer transition-all ${
                              isSelected 
                                ? 'text-sm font-bold text-[#76e2a1] scale-105' 
                                : 'text-[11px] text-text-muted scale-95 hover:text-text-main'
                            }`}
                          >
                            {val}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <p className="text-[8px] text-text-muted mt-1 font-sans">{t.volumePicker}</p>
                </div>
              </div>
            </>
          )}

          {/* Toggle to custom form */}
          <div className="px-4 py-1.5">
            <button 
              onClick={() => setShowCustomForm(true)}
              className="w-full py-2 rounded-xl border border-dashed border-border-main text-[10px] font-sans text-text-muted hover:text-[#76e2a1] hover:border-[#76e2a1]/30 transition-all flex items-center justify-center space-x-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>{t.addCustomMealBtn}</span>
            </button>
          </div>

        </div>
      ) : (
        /* Custom Food Input Form */
        <div className="flex-1 px-4 py-3 space-y-3 pb-24 overflow-y-auto">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#76e2a1]" />
            <span>{t.customFood}</span>
          </div>

          <div>
            <label className="text-[9px] font-bold text-text-muted uppercase tracking-wider block mb-1">{t.foodName}</label>
            <input 
              type="text" 
              placeholder="e.g. Scrambled Eggs with Spinach"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-bg-card border border-border-main text-xs font-sans text-text-main focus:outline-none focus:border-[#76e2a1]"
            />
          </div>

          <div>
            <label className="text-[9px] font-bold text-text-muted uppercase tracking-wider block mb-1">{t.brand}</label>
            <input 
              type="text" 
              placeholder="e.g. Fresh Eggs Organic"
              value={customBrand}
              onChange={(e) => setCustomBrand(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-bg-card border border-border-main text-xs font-sans text-text-main focus:outline-none focus:border-[#76e2a1]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-text-muted uppercase tracking-wider block mb-1">Calories (kcal)</label>
              <input 
                type="number"
                value={customCalories}
                onChange={(e) => setCustomCalories(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 rounded-xl bg-bg-card border border-border-main text-xs font-mono text-text-main focus:outline-none focus:border-[#76e2a1]"
              />
            </div>
            <div>
              <label className="text-[9px] font-bold text-text-muted uppercase tracking-wider block mb-1">Carbs (g)</label>
              <input 
                type="number"
                value={customCarbs}
                onChange={(e) => setCustomCarbs(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 rounded-xl bg-bg-card border border-border-main text-xs font-mono text-text-main focus:outline-none focus:border-[#76e2a1]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-text-muted uppercase tracking-wider block mb-1">Protein (g)</label>
              <input 
                type="number"
                value={customProtein}
                onChange={(e) => setCustomProtein(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 rounded-xl bg-bg-card border border-border-main text-xs font-mono text-text-main focus:outline-none focus:border-[#76e2a1]"
              />
            </div>
            <div>
              <label className="text-[9px] font-bold text-text-muted uppercase tracking-wider block mb-1">Fat (g)</label>
              <input 
                type="number"
                value={customFat}
                onChange={(e) => setCustomFat(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 rounded-xl bg-bg-card border border-border-main text-xs font-mono text-text-main focus:outline-none focus:border-[#76e2a1]"
              />
            </div>
          </div>

          <button 
            type="button"
            onClick={() => setShowCustomForm(false)}
            className="text-[10px] text-text-muted hover:text-text-main block pt-2 underline cursor-pointer"
          >
            {lang === 'en' ? "← Select from catalog instead" : "← ជ្រើសរើសពីអាហារក្នុងបញ្ជីវិញ"}
          </button>
        </div>
      )}

      {/* Persistent Button at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border-main bg-bg-main z-20">
        {!showCustomForm ? (
          <motion.button
            id="btn-confirm-add-breakfast"
            whileTap={{ scale: 0.98 }}
            onClick={handleAdd}
            disabled={!selectedFood}
            className="w-full py-3 bg-[#76e2a1] hover:bg-[#62cb8d] disabled:opacity-50 text-[#111317] font-extrabold text-xs tracking-wider uppercase font-sans rounded-full flex items-center justify-center space-x-2 shadow-lg transition-colors cursor-pointer"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>{mealTitle}</span>
          </motion.button>
        ) : (
          <motion.button
            id="btn-confirm-add-custom-food"
            disabled={!customName.trim()}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddCustom}
            className={`w-full py-3 font-extrabold text-xs tracking-wider uppercase font-sans rounded-full flex items-center justify-center space-x-2 shadow-lg transition-colors cursor-pointer ${
              customName.trim() 
                ? 'bg-[#76e2a1] hover:bg-[#62cb8d] text-[#111317]'
                : 'bg-bg-hover text-text-muted cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>{t.logFood}</span>
          </motion.button>
        )}
      </div>
    </div>
  );
}

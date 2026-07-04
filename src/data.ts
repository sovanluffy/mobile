/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FoodItem, WorkoutSession, NutritionSummary, MealGoal, UserProfile } from './types';

export const USER_PROFILE_DATA: UserProfile = {
  name: "Alex Rivera",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
  streak: 14,
  level: "Elite Athlete",
  xp: 4250,
  xpNextLevel: 5000,
  weightKg: 78.4,
  heightCm: 182,
  age: 26
};

export const ALMOND_MILK_FOOD: FoodItem = {
  id: "almond-milk",
  name: "Almond Milk",
  brand: "Alpro",
  calories: 45,      // per 100 mL
  carbs: 4.8,        // per 100 mL
  protein: 3.4,      // per 100 mL
  fat: 1.5,          // per 100 mL
  defaultAmount: 100,
  unit: "mL",
  image: "almond_milk", // references the generated asset
  categories: ['breakfast', 'snacks']
};

export const FOOD_CATALOG: FoodItem[] = [
  ALMOND_MILK_FOOD,
  {
    id: "avocado-toast",
    name: "Avocado Toast with Egg",
    brand: "Fresh Homemade",
    calories: 290,     // per 100g
    carbs: 22.0,
    protein: 11.0,
    fat: 18.0,
    defaultAmount: 150,
    unit: "g",
    image: "avocado_toast",
    categories: ['breakfast', 'lunch']
  },
  {
    id: "scrambled-eggs",
    name: "Organic Scrambled Eggs",
    brand: "Cage-Free Eggs",
    calories: 140,     // per 100g
    carbs: 1.2,
    protein: 12.5,
    fat: 9.5,
    defaultAmount: 120,
    unit: "g",
    image: "scrambled_eggs",
    categories: ['breakfast', 'lunch']
  },
  {
    id: "oatmeal-berries",
    name: "Oatmeal with Fresh Berries",
    brand: "Rolled Oats Organic",
    calories: 180,     // per 100g
    carbs: 34.0,
    protein: 6.0,
    fat: 3.0,
    defaultAmount: 200,
    unit: "g",
    image: "oatmeal",
    categories: ['breakfast']
  },
  {
    id: "protein-shake",
    name: "Whey Protein Isolate Shake",
    brand: "Optimum Nutrition",
    calories: 120,     // per serving (30g)
    carbs: 2.0,
    protein: 24.0,
    fat: 1.0,
    defaultAmount: 30,
    unit: "g",
    image: "protein_shake",
    categories: ['breakfast', 'snacks']
  },
  {
    id: "greek-yogurt",
    name: "Greek Yogurt 0% Fat",
    brand: "Fage",
    calories: 57,      // per 100g
    carbs: 3.8,
    protein: 10.3,
    fat: 0.0,
    defaultAmount: 150,
    unit: "g",
    image: "greek_yogurt",
    categories: ['breakfast', 'snacks']
  },
  {
    id: "grilled-chicken",
    name: "Grilled Chicken Breast",
    brand: "MealPrep Elite",
    calories: 165,     // per 100g
    carbs: 0.0,
    protein: 31.0,
    fat: 3.6,
    defaultAmount: 150,
    unit: "g",
    image: "grilled_chicken",
    categories: ['lunch', 'dinner']
  },
  {
    id: "banana",
    name: "Organic Banana",
    brand: "Fresh Fruit",
    calories: 89,      // per 100g
    carbs: 22.8,
    protein: 1.1,
    fat: 0.3,
    defaultAmount: 100,
    unit: "g",
    image: "banana",
    categories: ['breakfast', 'snacks']
  },
  {
    id: "grilled-salmon-plate",
    name: "Grilled Salmon Plate",
    brand: "Keto Kitchen",
    calories: 206,
    carbs: 1.5,
    protein: 22.0,
    fat: 12.0,
    defaultAmount: 150,
    unit: "g",
    image: "grilled_salmon_plate",
    categories: ['lunch', 'dinner']
  },
  {
    id: "mixed-green-salad",
    name: "Mixed Green Salad",
    brand: "Organic Greens",
    calories: 45,
    carbs: 3.5,
    protein: 1.2,
    fat: 2.5,
    defaultAmount: 120,
    unit: "g",
    image: "mixed_green_salad",
    categories: ['lunch', 'dinner', 'snacks']
  },
  {
    id: "steamed-sweet-potato",
    name: "Steamed Sweet Potato",
    brand: "Farmer's Market",
    calories: 86,
    carbs: 20.0,
    protein: 1.6,
    fat: 0.1,
    defaultAmount: 150,
    unit: "g",
    image: "steamed_sweet_potato",
    categories: ['lunch', 'dinner', 'snacks']
  }
];

export const INITIAL_NUTRITION: NutritionSummary = {
  goal: 2166,
  intake: 1268,
  burned: 42,
  carbsGoal: 218,
  carbsIntake: 156,
  proteinGoal: 123,
  proteinIntake: 41,
  fatGoal: 70,
  fatIntake: 43
};

export const INITIAL_MEAL_GOALS: MealGoal[] = [
  { category: 'breakfast', name: 'Breakfast', intake: 428, goal: 559 },
  { category: 'lunch', name: 'Lunch', intake: 713, goal: 1155 },
  { category: 'dinner', name: 'Dinner', intake: 549, goal: 741 },
  { category: 'snacks', name: 'Snacks', intake: 98, goal: 145 }
];

export const INITIAL_WORKOUT_SESSION: WorkoutSession = {
  id: "chest-d1",
  name: "Day 1 - Chest",
  week: 1,
  day: 1,
  completed: false,
  durationMin: 45,
  caloriesBurned: 340,
  volumeKg: 4280,
  exercises: [
    {
      id: "ex-1",
      name: "Bench Press - Bars",
      target: "Chest",
      completed: true,
      sets: [
        { reps: 12, weight: 60, completed: true },
        { reps: 12, weight: 60, completed: true },
        { reps: 15, weight: 60, completed: true }
      ]
    },
    {
      id: "ex-2",
      name: "Incline Press - Dumbbell",
      target: "Chest",
      completed: false,
      sets: [
        { reps: 12, weight: 20, completed: false },
        { reps: 12, weight: 20, completed: false },
        { reps: 12, weight: 20, completed: false }
      ]
    },
    {
      id: "ex-3",
      name: "Decline Press - Dumbbell",
      target: "Chest",
      completed: false,
      sets: [
        { reps: 12, weight: 25, completed: false },
        { reps: 12, weight: 25, completed: false },
        { reps: 12, weight: 25, completed: false }
      ]
    },
    {
      id: "ex-4",
      name: "Cable Pec Flys",
      target: "Chest",
      completed: false,
      sets: [
        { reps: 15, weight: 10, completed: false },
        { reps: 15, weight: 10, completed: false },
        { reps: 15, weight: 10, completed: false }
      ]
    },
    {
      id: "ex-5",
      name: "Dumbbell Pullover",
      target: "Chest",
      completed: false,
      sets: [
        { reps: 12, weight: 25, completed: false },
        { reps: 12, weight: 25, completed: false },
        { reps: 12, weight: 25, completed: false }
      ]
    }
  ]
};

export const WEEK_DAYS = [
  { label: "D1", name: "CHEST", completed: true, active: true },
  { label: "D2", name: "ABS", completed: false, active: false },
  { label: "D3", name: "LEGS", completed: false, active: false },
  { label: "D4", name: "ARMS", completed: false, active: false },
  { label: "D5", name: "CHEST", completed: false, active: false },
  { label: "D6", name: "LEGS", completed: false, active: false }
];

export const WEIGHT_HISTORY = [
  { date: "Jun 28", weight: 79.2 },
  { date: "Jun 29", weight: 78.9 },
  { date: "Jun 30", weight: 78.7 },
  { date: "Jul 01", weight: 78.5 },
  { date: "Jul 02", weight: 78.6 },
  { date: "Jul 03", weight: 78.4 }
];

export const CALORIE_HISTORY = [
  { date: "Mon", consumed: 2100, burned: 410 },
  { date: "Tue", consumed: 1950, burned: 380 },
  { date: "Wed", consumed: 2250, burned: 520 },
  { date: "Thu", consumed: 1800, burned: 300 },
  { date: "Fri", consumed: 1268, burned: 42 } // Today
];

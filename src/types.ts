/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MealCategory = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export interface FoodItem {
  id: string;
  name: string;
  brand: string;
  calories: number; // per 100g or 100mL
  carbs: number;    // per 100g or 100mL
  protein: number;  // per 100g or 100mL
  fat: number;      // per 100g or 100mL
  defaultAmount: number;
  unit: string;
  image: string;
  categories?: MealCategory[];
}

export interface MealLog {
  id: string;
  category: MealCategory;
  name: string;
  brand: string;
  amount: number;
  unit: string;
  calories: number;
  carbs: number;
  protein: number;
  fat: number;
  timestamp: string;
}

export interface SetLog {
  reps: string | number;
  weight: string | number;
  completed: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  target: string;
  sets: SetLog[];
  completed: boolean;
}

export interface WorkoutSession {
  id: string;
  name: string;
  week: number;
  day: number;
  exercises: Exercise[];
  completed: boolean;
  durationMin: number;
  caloriesBurned: number;
  volumeKg: number;
  dateCompleted?: string;
}

export interface NutritionSummary {
  goal: number;
  intake: number;
  burned: number;
  carbsGoal: number;
  carbsIntake: number;
  proteinGoal: number;
  proteinIntake: number;
  fatGoal: number;
  fatIntake: number;
}

export interface MealGoal {
  category: MealCategory;
  intake: number;
  goal: number;
  name: string;
}

export interface WeightLog {
  date: string;
  weight: number;
}

export interface WaterLog {
  amountMl: number;
  goalMl: number;
}

export interface UserProfile {
  name: string;
  avatar: string;
  streak: number;
  level: string;
  xp: number;
  xpNextLevel: number;
  weightKg: number;
  heightCm: number;
  age: number;
}

export type Language = 'en' | 'kh';

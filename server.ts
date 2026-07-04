/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const PORT = 3000;
const app = express();

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY environment variable is missing.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

const ai = getGeminiClient();

// API Route for AI Coach
app.post('/api/chat', async (req, res) => {
  try {
    const { message, lang, context } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Missing message query" });
    }

    // Dynamic system instructions incorporating context and chosen language
    const currentLangLabel = lang === 'kh' ? 'Khmer (ភាសាខ្មែរ)' : 'English';
    const systemInstruction = `You are 'Kinetic AI Coach', an elite personal trainer and sports nutritionist.
You are helping the user, Alex Rivera, optimize their athletic training, diet, and compound lift volumes.
Current Language Selected: ${currentLangLabel}.
IMPORTANT: You MUST write your entire response exclusively in the ${currentLangLabel} language.

Your tone should be professional, precise, encouraging, and athletic.
Format your responses to be extremely readable and scannable. Use clean bullet points and bold formatting (e.g., **Key Macro recommendation**). Avoid long paragraphs or generic greetings.

Here is the exact real-time state of Alex's profile and logging for context:
- User Profile: ${JSON.stringify(context?.userProfile || {})}
- Active Nutrition Metrics & Goals: ${JSON.stringify(context?.nutritionSummary || {})}
- Active Workout Chest Program: ${JSON.stringify(context?.workoutSession || {})}

Analyze their specific metrics and compound set check-offs directly! Give them constructive feedback, hydration tips, or exercise tutorial form notes based on what they asked, referencing their logs wherever possible. Keep responses concise (under 250 words) to fit the mobile device beautifully.`;

    if (!ai) {
      // Fallback mock coaching in appropriate language if API key is not ready yet
      const fallbackReply = lang === 'kh'
        ? "**ចំណាំ៖ គ្រូបង្វឹកសាកល្បង**\n\n- **កាបូអ៊ីដ្រាតដែលបានកត់ត្រា**: 156g (វឌ្ឍនភាពល្អ!)\n- **ប្រូតេអ៊ីន**: 41g (នៅខ្វះនៅឡើយ!) អ្នកគួរតែញ៉ាំអាហារដែលមានប្រូតេអ៊ីនបន្ថែមដូចជាស៊ុត ឬសាច់មាន់អាំង ដើម្បីជួយជួសជុលសាច់ដុំទ្រូងដែលបានហាត់នៅថ្ងៃនេះ។\n- **គន្លឹះហាត់**: រក្សាស្មារបស់អ្នកឱ្យណែននៅលើកៅអីហាត់ Bench Press ដើម្បីកាត់បន្ថយសម្ពាធស្មា។"
        : "**Prototype Demo Feedback**\n\n- **Protein Intake**: Currently at 41g, which is quite low for post-chest hypertrophy! Consider adding a serving of **Whey Protein Isolate** or **Grilled Chicken Breast** from your food catalog.\n- **Compound Balance**: Your Day 1 Chest Volume is currently 4280 kg. Keep pushing to complete the pending dumbbell sets for maximum progress!\n- *To unlock live AI coaching, make sure you configure your GEMINI_API_KEY in Settings > Secrets!*";
      
      return res.json({ reply: fallbackReply });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text || (lang === 'kh' ? "ខ្ញុំមិនអាចដំណើរការការស្នើសុំបានទេ" : "I couldn't process that coaching request.");
    res.json({ reply });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error?.message || "Internal server coaching error" });
  }
});

// API Route for AI Plan Generation
app.post('/api/generate-plan', async (req, res) => {
  try {
    const { goal, height, weight, age, activityLevel, lang } = req.body;

    const currentLangLabel = lang === 'kh' ? 'Khmer (ភាសាខ្មែរ)' : 'English';

    const prompt = `Generate a daily athletic calorie and nutrition meal plan for:
- Goal: ${goal}
- Height: ${height} cm
- Weight: ${weight} kg
- Age: ${age} years old
- Activity Level: ${activityLevel}

Please formulate the daily target calories, carbohydrate (carbsGoal), protein (proteinGoal), and fat (fatGoal) targets.
Also formulate a customized, premium food suggestion plan with 4 categories: 'breakfast', 'lunch', 'dinner', and 'snacks'.
For each category, suggest 1 or 2 clean-eating healthy food items with precise grams/ml portion sizes, calorie counts, carbs (g), protein (g), and fat (g).
IMPORTANT: Return your response strictly in the ${currentLangLabel} language. All food names, brands, explanations, and titles MUST be in ${currentLangLabel}.`;

    if (!ai) {
      // Return beautiful fallback mock data depending on language
      const isKh = lang === 'kh';
      const fallbackExplanation = isKh
        ? `ផែនការនេះត្រូវបានរចនាឡើងសម្រាប់គោលដៅ ${goal} របស់អ្នក ដើម្បីបង្កើនប្រសិទ្ធភាពមេតាបូលីស និងបង្កើនការស្ដារឡើងវិញនៃសាច់ដុំ។`
        : `This custom athletic plan is calibrated for your ${goal} goal to optimize metabolism, retain lean mass, and fuel hypertrophic performance.`;

      const fallbackMeals = [
        {
          category: 'breakfast',
          name: isKh ? "អាហារពេលព្រឹកសម្បូរប្រូតេអ៊ីន" : "High-Protein Breakfast",
          foods: [
            {
              name: isKh ? "ស៊ុតស្ងោរជាមួយផ្លែបឺរ" : "Boiled Eggs & Avocado",
              brand: isKh ? "ស្រស់ៗ និងធម្មជាតិ" : "Fresh & Organic",
              amount: 180,
              calories: 320,
              carbs: 12,
              protein: 20,
              fat: 22
            },
            {
              name: isKh ? "ទឹកដោះគោអាល់ម៉ុន" : "Almond Milk",
              brand: isKh ? "គ្មានជាតិស្ករ" : "Unsweetened",
              amount: 250,
              calories: 40,
              carbs: 2,
              protein: 1,
              fat: 3
            }
          ]
        },
        {
          category: 'lunch',
          name: isKh ? "អាហារថ្ងៃត្រង់បង្កើនថាមពល" : "Anabolic Performance Lunch",
          foods: [
            {
              name: isKh ? "សាច់ទ្រូងមាន់អាំងជាមួយបាយសម្រូប" : "Grilled Chicken Breast with Brown Rice",
              brand: isKh ? "ចម្អិននៅផ្ទះ" : "Meal Prep Co.",
              amount: 350,
              calories: 580,
              carbs: 45,
              protein: 48,
              fat: 12
            }
          ]
        },
        {
          category: 'dinner',
          name: isKh ? "អាហារពេលល្ងាចស្ដារសាច់ដុំ" : "Muscle Recovery Dinner",
          foods: [
            {
              name: isKh ? "ត្រីសាល់ម៉ុនអាំងជាមួយបន្លែបៃតង" : "Baked Salmon Fillet & Steamed Asparagus",
              brand: isKh ? "ធម្មជាតិ" : "Wild-caught",
              amount: 300,
              calories: 450,
              carbs: 8,
              protein: 38,
              fat: 24
            }
          ]
        },
        {
          category: 'snacks',
          name: isKh ? "អាហារសម្រន់ជំនួយថាមពល" : "Clean Fitness Snacks",
          foods: [
            {
              name: isKh ? "យ៉ាអួរក្រិចជាមួយផ្លែស្ត្រប៊ឺរី" : "Greek Yogurt with Berries",
              brand: isKh ? "ជាតិខ្លាញ់ ០%" : "0% Non-fat",
              amount: 150,
              calories: 120,
              carbs: 14,
              protein: 15,
              fat: 1
            }
          ]
        }
      ];

      const calculatedCalories = Math.round(weight * (goal.toLowerCase().includes('gain') || goal.toLowerCase().includes('bulk') ? 32 : goal.toLowerCase().includes('lose') ? 22 : 26));
      const calculatedProtein = Math.round(weight * 1.8);
      const calculatedFat = Math.round(weight * 0.9);
      const calculatedCarbs = Math.round((calculatedCalories - (calculatedProtein * 4) - (calculatedFat * 9)) / 4);

      return res.json({
        dailyCalories: calculatedCalories,
        carbsGoal: calculatedCarbs,
        proteinGoal: calculatedProtein,
        fatGoal: calculatedFat,
        explanation: fallbackExplanation,
        meals: fallbackMeals
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are 'Kinetic AI Nutritionist', an elite sports dietitian.
You must output a highly optimized calorie goal and macronutrient targets (protein, carbs, fats in grams) matching the user's specific biometrics and goals.
Provide exactly 4 meal suggestions (breakfast, lunch, dinner, snacks) using the requested JSON schema.
The languages of all returned texts (explanation, meal names, food names, brand) must match the requested language.`,
        temperature: 0.6,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dailyCalories: { type: Type.INTEGER },
            carbsGoal: { type: Type.INTEGER },
            proteinGoal: { type: Type.INTEGER },
            fatGoal: { type: Type.INTEGER },
            explanation: { type: Type.STRING },
            meals: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  name: { type: Type.STRING },
                  foods: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        brand: { type: Type.STRING },
                        amount: { type: Type.INTEGER },
                        calories: { type: Type.INTEGER },
                        carbs: { type: Type.INTEGER },
                        protein: { type: Type.INTEGER },
                        fat: { type: Type.INTEGER }
                      },
                      required: ["name", "brand", "amount", "calories", "carbs", "protein", "fat"]
                    }
                  }
                },
                required: ["category", "name", "foods"]
              }
            }
          },
          required: ["dailyCalories", "carbsGoal", "proteinGoal", "fatGoal", "explanation", "meals"]
        }
      }
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    res.json(data);

  } catch (error: any) {
    console.error("Gemini Plan Generation Error:", error);
    res.status(500).json({ error: error?.message || "Internal server plan generation error" });
  }
});

// Setup Vite Dev server or Production Static serving
async function initServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production static build serving loaded.");
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kinetic Full-Stack Server running on http://0.0.0.0:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start server:", err);
});

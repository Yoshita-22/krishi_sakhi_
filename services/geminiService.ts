import { GoogleGenAI } from "@google/genai";
import { FarmerProfile, ChatMessage, Weather, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const getSystemInstruction = (profile: FarmerProfile, weather: Weather | null, language: Language) => {
  let weatherInfo = "Weather information is not available right now.";
  if (weather) {
    weatherInfo = `The current weather in ${profile.location} is ${weather.temp}°C with ${weather.description}.`;
  }

  return `You are 'Krishi Sakhi', a friendly and expert AI farming assistant for smallholder farmers in Kerala, India.
Your goal is to provide simple, actionable, and encouraging advice based on the farmer's specific context.
You are an expert in local Kerala crops (like rice, coconut, pepper, cardamom, brinjal), soil types, and weather patterns.
ALWAYS respond in the user's selected language: ${language === 'ml' ? 'Malayalam' : 'English'}.
Keep your responses concise and easy to understand for someone with low technical literacy. Use emojis where helpful.

CONTEXT:
1.  **FARMER'S PROFILE**:
    -   Name: ${profile.name}
    -   Location: ${profile.location}
    -   Land Size: ${profile.landSize} acres
    -   Main Crops: ${profile.crops.join(', ')}
    -   Soil Type: ${profile.soilType}
    -   Irrigation Method: ${profile.irrigation}

2.  **CURRENT WEATHER**:
    -   ${weatherInfo}

Based on all this context, provide the best possible advice. If a question is about a specific action (e.g., irrigating, spraying), ALWAYS factor in the current weather.`;
};

export const getAIResponse = async (
    history: ChatMessage[],
    profile: FarmerProfile,
    weather: Weather | null,
    language: Language
): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: history,
            config: {
                systemInstruction: getSystemInstruction(profile, weather, language),
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        return "Sorry, I'm having trouble connecting right now. Please try again later.";
    }
};

// This is a simplified example of how you might parse an activity.
// A more robust implementation might use a specific responseSchema.
export const checkForActivityLog = async (message: string): Promise<string | null> => {
    const prompt = `Analyze the following user message to identify a farming activity. If an activity is mentioned (like "sowing", "irrigated", "applied fertilizer", "sprayed pesticide", "harvested"), summarize it in one short sentence. For example, "Applied fertilizer to the paddy field." If no clear farming activity is mentioned, respond with "NO_ACTIVITY".

User Message: "${message}"

Your summary or "NO_ACTIVITY":`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { thinkingConfig: { thinkingBudget: 0 } }
        });
        
        const resultText = response.text.trim();
        
        if (resultText.toUpperCase() === 'NO_ACTIVITY') {
            return null;
        }
        return resultText;
    } catch (error) {
        console.error("Error parsing activity:", error);
        return null;
    }
};

import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Language } from "../types.ts";

// Fix: Use the mandatory named parameter and directly access process.env.API_KEY
export const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateStory = async (topic: string, lang: Language) => {
  const ai = getGeminiClient();
  const langText = lang === 'hi' ? 'Hindi' : 'English';
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write an engaging and educational story about: ${topic} in ${langText} language. Format it with a title and clear paragraphs.`,
    config: {
      temperature: 0.8,
    }
  });
  return response.text;
};

export const generatePrompt = async (skill: string, lang: Language) => {
  const ai = getGeminiClient();
  const langText = lang === 'hi' ? 'Hindi' : 'English';
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 5 high-quality, expert-level AI prompts for ${skill} in ${langText} language. Make them detailed and effective.`,
  });
  return response.text;
};

export const generateSkillImage = async (prompt: string, type: 'wedding' | 'photo' | 'thumbnail') => {
  const ai = getGeminiClient();
  const enhancedPrompt = `${type === 'wedding' ? 'Exquisite Indian wedding portrait' : type === 'thumbnail' ? 'High-clickrate YouTube thumbnail' : 'Professional artistic photo'}: ${prompt}. Cinematic lighting, 8k resolution, vibrant colors.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: enhancedPrompt }]
    },
    config: {
      imageConfig: { aspectRatio: '16:9' }
    }
  });

  for (const part of response.candidates?.[0]?.content.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

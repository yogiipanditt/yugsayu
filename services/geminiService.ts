
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateLoveNote = async (prompt?: string): Promise<any> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt || "Write an incredibly cute romantic note. Focus specifically on one of these categories: Sweet Memories, Late-night Calls, Meaningful Texts, Deep Care, Sacred Promises, or Shared Dreams. Theme: Long-distance love and the beautiful hope of finally meeting and building a life together. Use a lot of cute emojis (🥺, 💖, ✨, 🧸, 🎀, ☁️, 💏, 💌, 🌠). The tone should be soft, sweet, and promising. DO NOT use the names 'Yogesh' or 'Sayuri'. Focus on 'You' and 'Me'.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            category: { 
              type: Type.STRING,
              enum: ['Memories', 'Calls', 'Texts', 'Care', 'Promises', 'Dreams']
            },
            iconType: { 
              type: Type.STRING, 
              enum: ['location', 'heart', 'compass', 'message', 'star', 'video', 'music', 'moon', 'gift'] 
            }
          },
          required: ["title", "content", "iconType", "category"],
        },
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error generating love note:", error);
    return {
      title: "Our Sacred Promise 🤙💖",
      content: "Distance is just a test of how far love can travel. I promise every mile between us only makes my care for you stronger. 🥺✨🎀",
      category: 'Promises',
      iconType: 'heart'
    };
  }
};

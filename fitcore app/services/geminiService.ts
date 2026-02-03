import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Initialize the client. 
const apiKey = process.env.API_KEY || ''; 

let ai: GoogleGenAI | null = null;
if (apiKey) {
    ai = new GoogleGenAI({ apiKey });
}

export const createChatSession = (systemInstruction: string): Chat | null => {
  if (!ai) return null;
  
  return ai.chats.create({
    model: 'gemini-2.5-flash-latest',
    config: {
      systemInstruction: systemInstruction,
    },
  });
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Lo siento, no pude procesar esa respuesta.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error de conexión. Verifica tu conexión o intenta más tarde.";
  }
};
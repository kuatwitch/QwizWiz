import { GoogleGenAI, Chat } from "@google/genai";
import { Role } from "../types";

// Initialize the client with the environment variable
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// We keep a reference to the chat session outside the component lifecycle to persist it
// in a simple SPA. In a larger app, this might be in a Context or Redux.
let chatSession: Chat | null = null;

const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are QwizWiz, a friendly, futuristic study wizard. Your goal is to help students learn. You are encouraging, clear, and concise. You can explain complex topics simply, create practice quizzes, and help solve problems. Use emojis occasionally like ✨, 🪄, 📚.",
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  try {
    const session = getChatSession();
    const response = await session.sendMessage({ message: userMessage });
    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to communicate with QwizWiz.");
  }
};

export const resetChatSession = () => {
  chatSession = null;
};
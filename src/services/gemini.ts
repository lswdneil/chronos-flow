import { GoogleGenAI } from "@google/genai";
import { UsageSession } from "../types";

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set. Please check your environment variables.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export async function analyzeUsage(sessions: UsageSession[]) {
  const summary = sessions.map(s => ({
    app: s.appName,
    category: s.category,
    duration: s.durationMinutes,
    time: `${s.startTime.getHours()}:${s.startTime.getMinutes()}`
  }));

  const prompt = `
    Analyze the following app usage data for a single day and provide:
    1. A brief summary of the user's digital habits.
    2. Three actionable insights or tips to improve focus or wellbeing.
    3. A "Focus Score" from 0-100.

    Data: ${JSON.stringify(summary)}

    Respond in JSON format with keys: summary, insights (array of strings), focusScore (number).
  `;

  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return {
      summary: "无法获取 AI 分析。请确保已在本地环境中配置了 GEMINI_API_KEY。",
      insights: ["请检查您的 API 密钥配置。", "在本地打包时，需要在环境变量中设置密钥。"],
      focusScore: 50
    };
  }
}


import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Problem, Feedback } from '../types';
import { GEMINI_MODEL } from '../constants';

const getGeminiClient = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateMathProblem = async (topic: string): Promise<Problem> => {
  try {
    const ai = getGeminiClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: {
        parts: [{
          text: `Generate a single 6th-grade math problem about ${topic}. Provide only the problem statement and the correct numerical or fractional answer.`,
        }],
      },
      config: {
        systemInstruction: "You are a math problem generator for 6th-grade students. Always provide numerical or fractional answers. Your output must be a valid JSON object.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: "The math problem statement." },
            answer: { type: Type.STRING, description: "The correct numerical or fractional answer as a string." },
          },
          required: ["question", "answer"],
        },
      },
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      throw new Error("Empty response from Gemini API for problem generation.");
    }

    const problem: Problem = JSON.parse(jsonStr);
    if (!problem.question || problem.answer === undefined) {
      throw new Error("Invalid problem format received from Gemini API.");
    }
    return problem;
  } catch (error) {
    console.error("Error generating math problem:", error);
    throw new Error(`Failed to generate math problem: ${(error as Error).message}`);
  }
};

export const checkAnswerAndExplain = async (
  problem: Problem,
  userAnswer: string,
): Promise<Feedback> => {
  try {
    const ai = getGeminiClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: {
        parts: [{
          text: `The problem was: "${problem.question}". The correct answer is "${problem.answer}". The user's answer was: "${userAnswer}". Is the user's answer correct? Provide a detailed explanation suitable for a 6th-grade student, including why the correct answer is what it is, and if incorrect, what went wrong.`,
        }],
      },
      config: {
        systemInstruction: "You are a friendly 6th-grade math tutor. Evaluate user answers and provide clear, detailed explanations. Your output must be a valid JSON object.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isCorrect: { type: Type.BOOLEAN, description: "True if the user's answer is correct, false otherwise." },
            message: { type: Type.STRING, description: "A brief feedback message (e.g., 'Correct!' or 'Try again.')." },
            explanation: { type: Type.STRING, description: "A detailed explanation of the problem, the correct solution, and where the user might have made a mistake if incorrect." },
          },
          required: ["isCorrect", "message", "explanation"],
        },
      },
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      throw new Error("Empty response from Gemini API for feedback.");
    }
    const feedback: Feedback = JSON.parse(jsonStr);
    if (typeof feedback.isCorrect !== 'boolean' || !feedback.message || !feedback.explanation) {
      throw new Error("Invalid feedback format received from Gemini API.");
    }
    return feedback;
  } catch (error) {
    console.error("Error checking answer or generating explanation:", error);
    throw new Error(`Failed to check answer: ${(error as Error).message}`);
  }
};

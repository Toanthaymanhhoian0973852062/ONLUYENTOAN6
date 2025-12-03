
export interface MathTopic {
  id: string;
  name: string;
  description: string;
}

export interface Problem {
  question: string;
  answer: string; // The expected correct answer, can be a number or formatted string.
}

export interface Feedback {
  isCorrect: boolean;
  message: string; // Short feedback like "Correct!" or "Try again."
  explanation: string; // Detailed explanation.
}

export interface ErrorState {
  message: string;
  details?: string;
}

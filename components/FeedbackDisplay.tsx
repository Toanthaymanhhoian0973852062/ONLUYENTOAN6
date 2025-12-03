
import React from 'react';
import { Feedback } from '../types';

interface FeedbackDisplayProps {
  feedback: Feedback;
}

export const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ feedback }) => {
  const feedbackClass = feedback.isCorrect
    ? 'bg-green-100 border-green-400 text-green-800'
    : 'bg-red-100 border-red-400 text-red-800';

  return (
    <div className={`p-6 rounded-lg border-l-4 ${feedbackClass} shadow-md`}>
      <h3 className="text-xl font-semibold mb-3">
        {feedback.isCorrect ? 'Tuyệt vời! Chính xác!' : 'Chưa đúng, hãy thử lại!'}
      </h3>
      <p className="text-lg mb-4">{feedback.message}</p>
      <div className="border-t border-gray-300 pt-4">
        <h4 className="text-lg font-semibold mb-2 text-gray-700">Giải thích:</h4>
        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{feedback.explanation}</p>
      </div>
    </div>
  );
};

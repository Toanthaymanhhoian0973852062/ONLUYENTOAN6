
import React from 'react';
import { Problem } from '../types';
import { Button } from './Button';

interface ProblemDisplayProps {
  problem: Problem;
  userAnswer: string;
  onAnswerChange: (answer: string) => void;
  onSubmitAnswer: () => void;
  isLoading: boolean;
}

export const ProblemDisplay: React.FC<ProblemDisplayProps> = ({
  problem,
  userAnswer,
  onAnswerChange,
  onSubmitAnswer,
  isLoading,
}) => {
  return (
    <div className="bg-indigo-50 p-6 rounded-lg shadow-inner mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Bài toán:</h2>
      <p className="text-xl text-gray-700 mb-6 leading-relaxed">{problem.question}</p>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <input
          type="text"
          value={userAnswer}
          onChange={(e) => onAnswerChange(e.target.value)}
          placeholder="Nhập câu trả lời của bạn"
          className="flex-grow p-3 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-gray-800 text-base"
          disabled={isLoading}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && userAnswer.trim() !== '' && !isLoading) {
              onSubmitAnswer();
            }
          }}
        />
        <Button
          onClick={onSubmitAnswer}
          disabled={userAnswer.trim() === '' || isLoading}
          variant="primary"
          className="w-full sm:w-auto text-lg"
        >
          {isLoading ? 'Đang kiểm tra...' : 'Kiểm tra'}
        </Button>
      </div>
    </div>
  );
};

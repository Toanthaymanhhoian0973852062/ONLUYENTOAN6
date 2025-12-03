
import React, { useState, useEffect, useCallback } from 'react';
import { MathTopic, Problem, Feedback, ErrorState } from '../types';
import { generateMathProblem, checkAnswerAndExplain } from '../services/geminiService';
import { ProblemDisplay } from '../components/ProblemDisplay';
import { FeedbackDisplay } from '../components/FeedbackDisplay';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Button } from '../components/Button';

interface PracticePageProps {
  topic: MathTopic;
  onBackToTopics: () => void;
}

export const PracticePage: React.FC<PracticePageProps> = ({ topic, onBackToTopics }) => {
  const [currentProblem, setCurrentProblem] = useState<Problem | null>(null);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorState | null>(null);

  const fetchNewProblem = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setFeedback(null);
    setUserAnswer('');
    try {
      const problem = await generateMathProblem(topic.name);
      setCurrentProblem(problem);
    } catch (err) {
      console.error("Failed to fetch new problem:", err);
      setError({ message: 'Không thể tạo bài toán mới.', details: (err as Error).message });
    } finally {
      setIsLoading(false);
    }
  }, [topic.name]); // Recreate if topic name changes

  useEffect(() => {
    fetchNewProblem();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchNewProblem]); // Fetch new problem on mount or when fetchNewProblem identity changes

  const handleSubmitAnswer = async () => {
    if (!currentProblem || userAnswer.trim() === '') return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await checkAnswerAndExplain(currentProblem, userAnswer);
      setFeedback(result);
    } catch (err) {
      console.error("Failed to check answer:", err);
      setError({ message: 'Không thể kiểm tra câu trả lời.', details: (err as Error).message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleNextProblem = () => {
    fetchNewProblem();
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-indigo-700 text-center">
        Luyện tập: {topic.name}
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Lỗi:</strong>
          <span className="block sm:inline ml-2">{error.message}</span>
          {error.details && <p className="text-sm mt-1">{error.details}</p>}
        </div>
      )}

      {isLoading && !currentProblem && <LoadingSpinner />}

      {currentProblem && (
        <>
          <ProblemDisplay
            problem={currentProblem}
            userAnswer={userAnswer}
            onAnswerChange={setUserAnswer}
            onSubmitAnswer={handleSubmitAnswer}
            isLoading={isLoading}
          />

          {feedback && <FeedbackDisplay feedback={feedback} />}
        </>
      )}

      <div className="flex flex-col sm:flex-row justify-between gap-4 sticky bottom-0 bg-white p-4 -mx-6 -mb-6 rounded-b-lg shadow-inner border-t border-gray-200">
        <Button onClick={onBackToTopics} variant="secondary" size="lg">
          &larr; Quay lại Chủ đề
        </Button>
        <Button
          onClick={handleNextProblem}
          disabled={isLoading || !currentProblem}
          variant="primary"
          size="lg"
        >
          Bài tiếp theo &rarr;
        </Button>
      </div>
    </div>
  );
};


import React from 'react';
import { MATH_TOPICS_GRADE_6 } from '../constants';
import { MathTopic } from '../types';
import { MathTopicCard } from '../components/MathTopicCard';

interface HomePageProps {
  onSelectTopic: (topic: MathTopic) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectTopic }) => {
  return (
    <div className="text-center p-4">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">
        Chọn chủ đề toán lớp 6 để ôn tập
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MATH_TOPICS_GRADE_6.map((topic) => (
          <MathTopicCard key={topic.id} topic={topic} onSelect={onSelectTopic} />
        ))}
      </div>
    </div>
  );
};

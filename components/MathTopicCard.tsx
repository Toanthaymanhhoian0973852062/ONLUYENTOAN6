
import React from 'react';
import { MathTopic } from '../types';
import { Button } from './Button';

interface MathTopicCardProps {
  topic: MathTopic;
  onSelect: (topic: MathTopic) => void;
}

export const MathTopicCard: React.FC<MathTopicCardProps> = ({ topic, onSelect }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-5 flex flex-col justify-between h-full">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{topic.name}</h3>
      <p className="text-gray-600 text-sm mb-4 flex-grow">{topic.description}</p>
      <Button onClick={() => onSelect(topic)} className="w-full" size="sm">
        Bắt đầu
      </Button>
    </div>
  );
};

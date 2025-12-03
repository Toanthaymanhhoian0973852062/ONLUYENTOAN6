
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="p-4 md:p-6 bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-t-lg shadow-md sticky top-0 z-10">
      <h1 className="text-2xl md:text-3xl font-bold text-center">
        Math Tutor Lớp 6
      </h1>
      <p className="text-center text-sm md:text-base mt-1 opacity-90">
        Ôn tập và tự luyện với Gemini AI
      </p>
    </header>
  );
};

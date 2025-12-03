
import React, { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { PracticePage } from './pages/PracticePage';
import { Header } from './components/Header';
import { MathTopic } from './types';

export enum AppRoute {
  Home,
  Practice,
}

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.Home);
  const [selectedTopic, setSelectedTopic] = useState<MathTopic | null>(null);

  const handleSelectTopic = (topic: MathTopic) => {
    setSelectedTopic(topic);
    setCurrentRoute(AppRoute.Practice);
  };

  const handleGoBackToTopics = () => {
    setSelectedTopic(null);
    setCurrentRoute(AppRoute.Home);
  };

  return (
    <div className="flex flex-col flex-grow">
      <Header />
      <main className="flex-grow p-4 md:p-6 lg:p-8">
        {currentRoute === AppRoute.Home && (
          <HomePage onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === AppRoute.Practice && selectedTopic && (
          <PracticePage topic={selectedTopic} onBackToTopics={handleGoBackToTopics} />
        )}
      </main>
    </div>
  );
  };

export default App;

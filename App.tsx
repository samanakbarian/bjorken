import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import MatchesView from './components/MatchesView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />;
      case 'matches':
        return <MatchesView />;
      case 'players':
        return (
          <div className="flex-1 flex items-center justify-center p-20 text-gray-500">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-2">Spelaröversikt</h2>
              <p>Kommer snart...</p>
            </div>
          </div>
        );
      case 'analysis':
        return (
          <div className="flex-1 flex items-center justify-center p-20 text-gray-500">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-2">Avancerad Analys</h2>
              <p>Kommer snart...</p>
            </div>
          </div>
        );
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-black font-sans antialiased text-gray-100 selection:bg-bjorkloven-green selection:text-white flex flex-col">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      {renderView()}
    </div>
  );
};

export default App;
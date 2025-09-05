import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import ScriptLibrary from './components/ScriptLibrary';
import StateGuide from './components/StateGuide';
import RecordingInterface from './components/RecordingInterface';
import SubscriptionModal from './components/SubscriptionModal';
import { useGeolocation } from './hooks/useGeolocation';
import { useUser } from './hooks/useUser';

function App() {
  const [currentView, setCurrentView] = useState('hero');
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const { user, login, upgradeUser } = useUser();
  const { location, error: locationError } = useGeolocation();

  // Mock state detection based on location
  const [currentState, setCurrentState] = useState('CA');

  useEffect(() => {
    if (location) {
      // Mock state detection - in real app, would use reverse geocoding
      const mockStates = ['CA', 'NY', 'TX', 'FL', 'IL'];
      const randomState = mockStates[Math.floor(Math.random() * mockStates.length)];
      setCurrentState(randomState);
    }
  }, [location]);

  const handleGetStarted = () => {
    if (!user) {
      login(); // Mock login
    }
    setCurrentView('dashboard');
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  const handleUpgrade = (plan) => {
    upgradeUser(plan);
    setShowSubscriptionModal(false);
    // Grant access to premium features
  };

  const requiresPremium = (feature) => {
    if (!user || user.subscriptionStatus === 'free') {
      setShowSubscriptionModal(true);
      return true;
    }
    return false;
  };

  return (
    <div className="min-h-screen">
      <Header 
        user={user}
        onViewChange={handleViewChange}
        currentView={currentView}
      />
      
      <main className="relative">
        {currentView === 'hero' && (
          <Hero onGetStarted={handleGetStarted} />
        )}
        
        {currentView === 'dashboard' && user && (
          <Dashboard 
            user={user}
            currentState={currentState}
            onViewChange={handleViewChange}
          />
        )}
        
        {currentView === 'scripts' && (
          <ScriptLibrary 
            user={user}
            onRequiresPremium={requiresPremium}
          />
        )}
        
        {currentView === 'guide' && (
          <StateGuide 
            currentState={currentState}
            user={user}
            onRequiresPremium={requiresPremium}
          />
        )}
        
        {currentView === 'record' && (
          <RecordingInterface 
            user={user}
            currentState={currentState}
            onRequiresPremium={requiresPremium}
          />
        )}
      </main>

      {showSubscriptionModal && (
        <SubscriptionModal
          onClose={() => setShowSubscriptionModal(false)}
          onUpgrade={handleUpgrade}
        />
      )}
    </div>
  );
}

export default App;
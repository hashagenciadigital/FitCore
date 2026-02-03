import React, { useState } from 'react';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Coach } from './pages/Coach';
import { Nutrition } from './pages/Nutrition';
import { Profile } from './pages/Profile';
import { Insights } from './pages/Insights';
import { Exercises } from './pages/Exercises';
import { Recovery } from './pages/Recovery';
import { Layout } from './components/Layout';
import { ViewState, ChatMode } from './types';

function App() {
  const [currentView, setView] = useState<ViewState>(ViewState.LANDING);
  const [chatMode, setChatMode] = useState<ChatMode>('TRAINER');

  if (currentView === ViewState.LANDING) {
    return <Landing onStart={() => setView(ViewState.DASHBOARD)} />;
  }

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard />;
      case ViewState.COACH:
        return <Coach mode={chatMode} />;
      case ViewState.NUTRITION:
        return <Nutrition />;
      case ViewState.PROFILE:
        return <Profile />;
      case ViewState.INSIGHTS:
        return <Insights />;
      case ViewState.EXERCISES:
        return <Exercises />;
      case ViewState.RECOVERY:
        return <Recovery />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setView} setChatMode={setChatMode}>
      {renderView()}
    </Layout>
  );
}

export default App;
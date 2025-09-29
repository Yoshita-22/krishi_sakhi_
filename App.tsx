import React, { useState, useCallback } from 'react';
import { Page, Language, FarmerProfile, CommunityPost, ActivityLog } from './types';
import { translations } from './constants';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Dashboard from './pages/Dashboard';
import ChatAssistant from './pages/ChatAssistant';
import Community from './pages/Community';
import Profile from './pages/Profile';
import KnowledgeBase from './pages/KnowledgeBase';
import ActivityLogPage from './pages/ActivityLogPage';
import MarketTrends from './pages/MarketTrends';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const [profile, setProfile] = useState<FarmerProfile | null>(null);

  const [activityLog, setActivityLog] = useState<ActivityLog[]>([
    { id: 1, date: "2024-07-20", description: "Sowed Paddy seeds", type: 'Sowing' },
    { id: 2, date: "2024-07-21", description: "Applied organic fertilizer to coconut trees", type: 'Fertilizer' },
    { id: 3, date: "2024-07-22", description: "Irrigated the paddy field", type: 'Irrigation' },
  ]);

  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>([
      { id: 1, author: "Suresh P.", location: "Wayanad", text: "Excellent yield from the new variety of ginger this season! The timely advice from the community was very helpful." },
      { id: 2, author: "Anitha V.", location: "Idukki", text: "Facing some issues with cardamom pests. Has anyone tried neem oil solution? Looking for suggestions." },
  ]);

  const addCommunityPost = (post: Omit<CommunityPost, 'id'>) => {
    setCommunityPosts(prevPosts => [{ ...post, id: Date.now() }, ...prevPosts]);
  };
  
  const addActivityLog = useCallback((activityData: Omit<ActivityLog, 'id'>) => {
     const newLog: ActivityLog = {
      id: Date.now(),
      ...activityData
    };
    setActivityLog(prev => [newLog, ...prev]);
  }, []);

  const handleProfileUpdate = (updatedProfile: FarmerProfile) => {
    setProfile(updatedProfile);
    // After creating for the first time, go to dashboard
    if (!profile) {
      setCurrentPage('dashboard');
    }
  };

  const t = translations[language];
  
  if (!profile) {
    return (
      <div className="bg-green-50 min-h-screen font-sans">
        <Header t={t} language={language} setLanguage={setLanguage} />
        <main className="container mx-auto p-4">
          <Profile t={t} profile={null} onUpdateProfile={handleProfileUpdate} />
        </main>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard t={t} profile={profile} activityLog={activityLog} setCurrentPage={setCurrentPage} />;
      case 'chat':
        return <ChatAssistant t={t} profile={profile} onAddActivity={addActivityLog} language={language}/>;
      case 'market':
        return <MarketTrends t={t} language={language} />;
      case 'knowledge':
        return <KnowledgeBase t={t} language={language} />;
      case 'community':
        return <Community t={t} posts={communityPosts} onAddPost={addCommunityPost} profile={profile} />;
      case 'profile':
        return <Profile t={t} profile={profile} onUpdateProfile={handleProfileUpdate} />;
      case 'activity':
        return <ActivityLogPage t={t} language={language} activityLog={activityLog} onAddActivity={addActivityLog} />;
      default:
        return <Dashboard t={t} profile={profile} activityLog={activityLog} setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-green-50 min-h-screen font-sans flex flex-col">
      <Header t={t} language={language} setLanguage={setLanguage} />
      <main className="flex-grow container mx-auto p-4 pb-24">
        {renderPage()}
      </main>
      <BottomNav t={t} currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default App;
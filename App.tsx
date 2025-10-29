
import React, { useState, useMemo } from 'react';
import { User, Role, Project } from './types';
import { MOCK_USERS, MOCK_PROJECTS } from './constants';
import Header from './components/Header';
import HomePage from './components/HomePage';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import AiRecommender from './components/AiRecommender';
import ProjectDetailsModal from './components/ProjectDetailsModal';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'dashboard' | 'ai'>('home');
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleLogin = (role: Role) => {
    const user = MOCK_USERS.find(u => u.role === role);
    if(user) {
      setCurrentUser(user);
    }
    setAuthModalOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
  };

  const PageComponent = useMemo(() => {
    switch (currentPage) {
      case 'dashboard':
        return currentUser ? <Dashboard user={currentUser} /> : <HomePage projects={MOCK_PROJECTS} onProjectClick={setSelectedProject}/>;
      case 'ai':
        return <AiRecommender />;
      case 'home':
      default:
        return <HomePage projects={MOCK_PROJECTS} onProjectClick={setSelectedProject}/>;
    }
  }, [currentPage, currentUser]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header
        user={currentUser}
        onLoginClick={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />
      <main className="container mx-auto px-4 py-8">
        {PageComponent}
      </main>
      
      {isAuthModalOpen && (
        <AuthModal
          onClose={() => setAuthModalOpen(false)}
          onLogin={handleLogin}
        />
      )}
      {selectedProject && (
        <ProjectDetailsModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onBuyNow={() => alert(`Simulating purchase for ${selectedProject.title}`)}
        />
      )}
    </div>
  );
}

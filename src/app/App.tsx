import { useState, useEffect } from 'react';
import { BirthdayHero } from './components/BirthdayHero';
import { MessageSection } from './components/MessageSection';
import { PhotoGallery } from './components/PhotoGallery';
import { Confetti } from './components/Confetti';
import { LoginPage } from './components/LoginPage';
import { ConfirmationPage } from './components/ConfirmationPage';
import { MusicPlayer } from './components/MusicPlayer';
import { MemoriesGallery } from './components/MemoriesGallery';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [confirmationCount, setConfirmationCount] = useState(0);
  const [showBirthday, setShowBirthday] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [currentPage, setCurrentPage] = useState('main');

  useEffect(() => {
    if (showBirthday) {
      const timer = setTimeout(() => {
        setShowContent(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [showBirthday]);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleConfirm = () => {
    if (confirmationCount < 2) {
      setConfirmationCount(confirmationCount + 1);
    } else {
      setShowBirthday(true);
    }
  };

  const handleCancel = () => {
    // Reset to login page
    setIsLoggedIn(false);
    setConfirmationCount(0);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (!showBirthday) {
    return (
      <ConfirmationPage 
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmationCount={confirmationCount}
      />
    );
  }

  if (currentPage === 'gallery') {
    return (
      <div className="min-h-screen">
        <MusicPlayer />
        <MemoriesGallery onBack={() => {
          setCurrentPage('main');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Confetti />
      <MusicPlayer />
      
      <div className={`transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        <BirthdayHero />
        <MessageSection />
        <PhotoGallery onOpenGallery={() => {
          setCurrentPage('gallery');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} />
      </div>
    </div>
  );
}
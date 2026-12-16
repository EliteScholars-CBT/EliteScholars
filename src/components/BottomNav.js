import React, { useEffect } from 'react';
import logo from '../assets/elite-scholars-logo.png';
import '../styles/desktop.css';
import ChallengeNotification from './ChallengeNotification';
import Icon from './Icon';

// ============================================================================
// BottomNav — 5 tabs: Study, Challenges, Leaderboard, Shop, Me
// Persistent during subject selection; hidden in quiz/result screens.
// In Learn mode it is shown on desktop only (as the left sidebar): desktopOnly.
// ============================================================================

export default function BottomNav({ currentScreen, onNavigate, userEmail, desktopOnly = false }) {
  const navItems = [
    { id: 'subjects', label: 'Study', icon: 'layers', activeIcon: 'bookOpen' },
    { id: 'challenges', label: 'Challenges', icon: 'swords', activeIcon: 'swords' },
    { id: 'leaderboard', label: 'Ranks', icon: 'trophy', activeIcon: 'trophy' },
    { id: 'shop', label: 'Shop', icon: 'shop', activeIcon: 'shop' },
    { id: 'profile', label: 'Me', icon: 'user', activeIcon: 'user' },
  ];

  const STUDY_SCREENS = new Set([
    'subjects',
    'examType',
    'ready',
    'quiz',
    'result',
    'learn',
    'game',
  ]);

  // Tells the stylesheet the side nav is on screen (desktop dashboard layout)
  useEffect(() => {
    document.body.classList.add('has-side-nav');
    return () => document.body.classList.remove('has-side-nav');
  }, []);

  return (
    <div className={`bottom-nav${desktopOnly ? ' bn-desktop-only' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="side-brand"><img src={logo} alt="" /><span>Elite<b>Scholars</b></span></div>
      {navItems.map((item) => {
        const isActive =
          item.id === 'subjects' ? STUDY_SCREENS.has(currentScreen) : currentScreen === item.id;
        return (
          <button
            key={item.id}
            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
          >
            <div className="bottom-nav-icon">
              {item.id === 'challenges' ? (
                <ChallengeNotification
                  userEmail={userEmail}
                  onClick={() => onNavigate('challenges')}
                />
              ) : (
                <Icon name={isActive ? item.activeIcon : item.icon} size={23} stroke={isActive ? 2.2 : 1.8} />
              )}
            </div>
            <div className={`bottom-nav-label ${isActive ? 'active-label' : ''}`}>{item.label}</div>
          </button>
        );
      })}
    </div>
  );
}

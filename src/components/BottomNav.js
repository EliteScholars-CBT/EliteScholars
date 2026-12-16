import React, { useEffect } from 'react';
import logo from '../assets/elite-scholars-logo.png';
import '../styles/desktop.css';
import ChallengeNotification from './ChallengeNotification';
import Icon from './Icon';
import { useTheme } from '../context/ThemeContext';
import { syncProfileToSheet } from '../utils/profileApi';
import { loadStats, loadAchievements, loadSubjectPerformance } from '../utils/storage';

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
    'flashcards',
  ]);

  const { theme, toggleTheme } = useTheme();
  // Desktop sidebar footer: sign out. Saves progress first, then reloads to the sign-in screen.
  const signOut = async () => {
    if (!window.confirm('Sign out of Elite Scholars?')) return;
    try {
      await Promise.race([
        Promise.resolve(syncProfileToSheet({ email: userEmail, stats: loadStats(userEmail), achievements: loadAchievements(userEmail), subjectPerformance: loadSubjectPerformance(userEmail) })),
        new Promise((r) => setTimeout(r, 1500)),
      ]);
    } catch { /* ignore */ }
    try { localStorage.removeItem('ep_user'); } catch { /* ignore */ }
    window.location.reload();
  };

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
      <div className="side-foot">
        <button type="button" className="bottom-nav-item side-foot-btn" onClick={toggleTheme} aria-label="Switch theme">
          <div className="bottom-nav-icon"><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={22} stroke={1.8} /></div>
          <div className="bottom-nav-label">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</div>
        </button>
        <button type="button" className="bottom-nav-item side-foot-btn" onClick={signOut} aria-label="Sign out">
          <div className="bottom-nav-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></svg>
          </div>
          <div className="bottom-nav-label">Sign out</div>
        </button>
      </div>
    </div>
  );
}

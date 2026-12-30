import React, { useState, useEffect } from 'react';
import { QB, JAMB_LEARN } from '../data/jamb';
import { WAEC_SUBJECTS, WAEC_QB, WAEC_LEARN } from '../data/waec/index';
import { NECO_SUBJECTS, NECO_QB, NECO_LEARN } from '../data/neco/index';
import { GST_SUBJECTS, GST_QB, GST_LEARN } from '../data/gst/index';
import { getDeck } from '../utils/flashDeck';
import { poolSize, logQuestionSummary } from '../utils/questionPool';
import StatusBar from './StatusBar';
import SquadShortcut from './SquadShortcut';
import AssignmentBanner from './AssignmentBanner';
import { getSessionToken } from '../utils/sessionFetch';
import { SUBJ } from '../data/subjects';
import { LGRAY, GRAY } from '../utils/colors';
import { SFX } from '../utils/sounds';
import { useTheme } from '../context/ThemeContext';
import Icon, { EmojiIcon } from './Icon';
import novelCover from '../assets/novelCover';

const MODES = [
  { id: 'learn',     label: 'Learn', icon: 'bookOpen' },
  { id: 'cbt',       label: 'CBT', icon: 'clipboard' },
  { id: 'flashcard', label: 'Flash', icon: 'cards' },
  { id: 'game',      label: 'Game', icon: 'gamepad' },
];

const MODE_DESC = {
  game:     'Quick brain games and XP',
  cbt:      'Practice past questions',
  learn:    'Study notes & key concepts',
  flashcard:'Quick card revision',
  game:     'Play & earn XP',
};

// Grid exams always use grid layout regardless of mode
const GRID_EXAMS = ['waec', 'neco', 'gst'];

export default function Subjects({
  name,
  examType = 'jamb',
  email = '',
  premiumUser = false,
  onOpenSquad,
  refreshTrigger,
  onStartCBT,
  onStartLearn,
  onStartFlashcard,
  onOpenSchool,
  onStartGame,
  onProfile,
  onBack,
}) {
  const { theme, toggleTheme } = useTheme();

  // The last mode the student picked (Learn, CBT, Flash or Game) is remembered, even after the browser is closed,
  // until they pick another. First time ever: Learn.
  const [mode, setModeState] = useState(() => {
    try { const v = localStorage.getItem('es_study_mode'); return ['learn', 'cbt', 'flashcard', 'game'].includes(v) ? v : 'learn'; } catch { return 'learn'; }
  });
  const setMode = (m) => { setModeState(m); try { localStorage.setItem('es_study_mode', m); } catch { /* ignore */ } };
  useEffect(() => { // the games guide can switch this screen to Game mode
    const on = (e) => { const m = e.detail; if (['learn', 'cbt', 'flashcard', 'game'].includes(m)) setMode(m); };
    window.addEventListener('es:set-mode', on);
    return () => window.removeEventListener('es:set-mode', on);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Log every subject's question count for every exam type (once per session).
  useEffect(() => { logQuestionSummary(); }, []);

  // ── Subject metadata, QB, and learn bank ───────────────────────────────────────
  const getSubjectsAndQB = () => {
    switch (examType) {
      case 'waec':    return { subjects: WAEC_SUBJECTS, qb: WAEC_QB, learn: WAEC_LEARN };
      case 'neco':    return { subjects: NECO_SUBJECTS, qb: NECO_QB, learn: NECO_LEARN };
      case 'jamb':    return { subjects: WAEC_SUBJECTS, qb: QB,      learn: JAMB_LEARN };
      case 'gst':     return { subjects: GST_SUBJECTS,  qb: GST_QB,  learn: GST_LEARN };
      default:        return { subjects: null, qb: null, learn: null };
    }
  };

  const { subjects: gridSubjects, qb: gridQB, learn: gridLearn } = getSubjectsAndQB();

  const isGridExam = GRID_EXAMS.includes(examType);

  useEffect(() => {
    if (!isGridExam || !gridSubjects || mode === 'game' || mode === 'flashcard') return;
    const hiddenIds = gridSubjects
      .filter((x) => (mode === 'learn' ? !((gridLearn || {})[x.id] || []).length : poolSize(examType, x.id) === 0))
      .map((x) => x.id);
    if (hiddenIds.length) console.warn(`[Subjects] ${examType.toUpperCase()} ${mode}: hidden →`, hiddenIds.join(', '));
  }, [examType, mode]); // eslint-disable-line react-hooks/exhaustive-deps

  const getJambTotalCount = (subjectId) => {
    if (mode === 'flashcard') return getDeck(subjectId, examType).length;
    return poolSize(examType, subjectId);
  };

  const hasLearnContent = (subjectId) => {
    const learnBank = JAMB_LEARN;
    return (learnBank[subjectId] || []).length > 0;
  };

  const hasQuestions = (subjectId) => poolSize(examType, subjectId) > 0;

  // ── Header label ─────────────────────────────────────────────────────────
  const examLabel = {
    jamb:    'JAMB',
    waec:    'WAEC',
    neco:    'NECO',
    gst:     'GST',
  }[examType] || 'Subjects';

  // ── Mode switch ───────────────────────────────────────────────────────────
  const handleModeSwitch = (m) => {
    SFX.select?.();
    setMode(m);
    if (m === 'game') onStartGame?.();
  };

  // ── Subject click ───────────────────────────────────────────────────────────
  const handleSubjectClick = (subjectId) => {
    SFX.select?.(); SFX.submit?.();
    if (mode === 'learn')     { onStartLearn?.(subjectId); return; }
    if (mode === 'flashcard') { onStartFlashcard?.(subjectId); return; }
    onStartCBT?.(subjectId);
  };

  // ── Build JAMB subject list for grid (used in CBT + Learn modes) ─────────
  // Replaces the old flat-list card layout for JAMB CBT mode.
  // Every subject JAMB students can take: the original nine plus the ones shared from the WAEC syllabus.
  const getJambGridSubjects = () => {
    const learnBank = JAMB_LEARN;
    const all = [
      ...Object.entries(SUBJ).filter(([id]) => id !== 'novel').map(([id, meta]) => ({ id, ...meta })),
      ...WAEC_SUBJECTS.filter((x) => Object.prototype.hasOwnProperty.call(learnBank, x.id) && !SUBJ[x.id]),
    ];
    if (mode === 'learn') return all.filter((x) => (learnBank[x.id] || []).length > 0);
    if (mode === 'flashcard') return all.filter((x) => getDeck(x.id, examType).length > 0);
    // CBT: subjects that have questions (JAMB bank, with the WAEC bank as a safety net)
    return all.filter((x) => hasQuestions(x.id));
  };

  // JAMB subjects we do not have content for yet: shown dimmed as "Coming soon" so the full list is visible.
  const JAMB_SOON = [
    { id: 'irs', label: 'Islamic Studies', icon: '🕌', color: '#0F766E', bg: '#CCFBF1' },
    { id: 'history', label: 'History', icon: '🏺', color: '#92400E', bg: '#FEF3C7' },
    { id: 'yoruba', label: 'Yoruba', icon: '🗣️', color: '#7C3AED', bg: '#EDE9FE' },
    { id: 'igbo', label: 'Igbo', icon: '🗣️', color: '#065F46', bg: '#DCFCE7' },
    { id: 'hausa', label: 'Hausa', icon: '🗣️', color: '#1D4ED8', bg: '#DBEAFE' },
    { id: 'fine_art', label: 'Fine Art', icon: '🎨', color: '#BE185D', bg: '#FCE7F3' },
    { id: 'home_econs', label: 'Home Economics', icon: '🍲', color: '#B91C1C', bg: '#FEE2E2' },
    { id: 'computer', label: 'Computer Studies', icon: '💻', color: '#334155', bg: '#E2E8F0' },
    { id: 'civic', label: 'Civic Education', icon: '🪪', color: '#4338CA', bg: '#E0E7FF' },
    { id: 'french', label: 'French', icon: '🇫🇷', color: '#1E40AF', bg: '#E0E7FF' },
  ];

  // ── JAMB novel card (CBT and Flash). Wounds to Wings is live: tapping it opens the practice or the cards. ──
  const showNovel = mode !== 'learn';
  const novelCount = showNovel ? getJambTotalCount('novel') : 0;

  const novelCard = (
    <div
      onClick={() => handleSubjectClick('novel')}
      className="lekki-card"
      style={{ margin: '12px 0 0' }}
    >
      <img src={novelCover} alt="Wounds to Wings book cover" width="46" height="69" style={{ width: 46, height: 69, borderRadius: 6, objectFit: 'cover', flex: 'none', boxShadow: '0 4px 12px rgba(0,0,0,.25)' }} />
      <div style={{ flex: 1 }}>
        <div className="lekki-title">Wounds to Wings</div>
        <div className="lekki-author">New JAMB novel · Literature</div>
        <div className="lekki-badge" style={{ background: '#FCE7F3', color: '#831843' }}>{mode === 'flashcard' ? 'REVISE' : 'READY'}</div>
      </div>
      <div className="lekki-question-count">
        <div className="lekki-question-number" style={{ color: '#831843' }}>{novelCount}</div>
        <div>{mode === 'flashcard' ? 'cards' : 'questions'}</div>
      </div>
    </div>
  );

  const flashUnavailable = false;

  // ── Whether to use grid layout ──────────────────────────────────────────────────
  // Grid exams (waec/neco/gst) always use grid.
  // JAMB now ALSO use grid for CBT and Learn (not just Learn).
  // Flashcard for JAMB stays as the old card list since it's unavailable anyway.
  const useGridLayout = isGridExam || mode === 'learn' || mode === 'cbt';

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="scr fd subjects-wrapper">
      {/* ── Header ── */}
      <div className="subjects-header">
        <div className="subjects-header-curve" />
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div className="subjects-welcome-label">{examLabel}</div>
            <div className="subjects-welcome-name">Hi {name || 'Student'} 👋</div>
            <div className="subjects-welcome-text">{MODE_DESC[mode]}</div>
          </div>
          <div className="settings-group">
            {onBack && (
              <button className="settings-group-btn theme-btn" onClick={onBack}>
                <span className="settings-group-icon"><Icon name="arrowLeft" size={16} /></span>
                <span className="settings-group-text">Back</span>
              </button>
            )}
            <button className="settings-group-btn theme-btn" onClick={toggleTheme}>
              <span className="settings-group-icon"><Icon name={theme === 'light' ? 'moon' : 'sun'} size={16} /></span>
              <span className="settings-group-text">{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>
          </div>
        </div>
      </div>

      {getSessionToken() && onOpenSchool ? <AssignmentBanner onOpen={onOpenSchool} /> : null}

      {/* ── Status updates (signed-in students) ── */}
      {getSessionToken() ? <StatusBar /> : null}
      {getSessionToken() && onOpenSquad ? <SquadShortcut email={email} onOpen={onOpenSquad} /> : null}

      {/* ── Mode toggle ── */}
      <div className="subjects-mode-toggle-wrap">
        <div className="subjects-mode-toggle">
          {MODES.map((m) => (
            <button
              key={m.id}
              className={`subjects-mode-btn ${mode === m.id ? 'active' : ''}`}
              onClick={() => handleModeSwitch(m.id)}
            >
              <Icon name={m.icon} size={13} /> {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Body ── */}
      <div className="scroll subjects-body">

        {/* Flashcard unavailable for grid exams */}
        {mode === 'game' ? (
          <div className="subjects-empty-state">
            <div className="subjects-empty-icon"><Icon name="gamepad" size={40} /></div>
            <div className="subjects-empty-title">Game mode</div>
            <div className="subjects-empty-sub">20+ quick brain games. Play, score and earn XP.</div>
            <button className="subjects-empty-btn" onClick={() => onStartGame?.()}>Start playing</button>
          </div>

        ) : flashUnavailable ? (
          <div className="subjects-empty-state">
            <div className="subjects-empty-icon"><Icon name="layers" size={40} /></div>
            <div className="subjects-empty-title">Flashcards Coming Soon</div>
            <div className="subjects-empty-sub">Flashcards are currently only available for JAMB. Check back later!</div>
            <button className="subjects-empty-btn" onClick={() => setMode('cbt')}>Switch to CBT</button>
          </div>

        ) : (isGridExam || useGridLayout) ? (
          /* ── GRID LAYOUT — used for all exam types in CBT and Learn mode ── */
          (() => {
            // For WAEC/NECO/GST use their dedicated subject list
            // For JAMB build from SUBJ filtered by availability
            const cardSubjects = isGridExam
              ? (gridSubjects || []).filter((x) => {
                  if (mode === 'flashcard') return getDeck(x.id, examType).length > 0;
                  if (mode === 'learn') return ((gridLearn || {})[x.id] || []).length > 0; // needs study topics
                  return poolSize(examType, x.id) > 0; // CBT: hide subjects with 0 questions
                })
              : [...getJambGridSubjects(), ...(mode === 'flashcard' ? [] : JAMB_SOON.map((x) => ({ ...x, soon: true })))];
            const cardQB       = isGridExam ? gridQB : QB;
            const cardLearn    = isGridExam ? gridLearn : (JAMB_LEARN);

            if (!cardSubjects.length) {
              return (
                <div className="subjects-empty-state">
                  <div className="subjects-empty-icon"><Icon name="file" size={40} /></div>
                  <div className="subjects-empty-title">
                    {mode === 'learn' ? 'No Study Notes Available Yet' : 'No Questions Available Yet'}
                  </div>
                  <div className="subjects-empty-sub">
                    {`More ${mode === 'learn' ? 'study notes are' : 'questions are'} being added. Please check back later!`}
                  </div>
                  <button className="subjects-empty-btn" onClick={onProfile}>Go to Profile</button>
                </div>
              );
            }

            return (
              <>
                <div className="subjects-grid">
                  {cardSubjects.map((subj) => {
                    // For grid exams: count from QB array + topic questions
                    // For JAMB: use the helper that already handles fallback + topics
                    let qCount;
                    if (mode === 'flashcard') {
                      qCount = getDeck(subj.id, examType).length;
                    } else if (isGridExam) {
                      qCount = poolSize(examType, subj.id);
                    } else {
                      qCount = getJambTotalCount(subj.id);
                    }

                    return (
                      <div
                        key={subj.id}
                        className="subjects-grid-card"
                        style={{ '--subject-color': subj.color, '--subject-bg': subj.bg, ...(subj.soon ? { opacity: 0.55, cursor: 'default' } : {}) }}
                        onClick={() => { if (!subj.soon) handleSubjectClick(subj.id); }}
                        aria-disabled={subj.soon ? 'true' : undefined}
                      >
                        <div className="subjects-grid-icon" style={{ background: subj.bg, color: subj.color }}>
                          <EmojiIcon emoji={subj.icon} size={24} />
                        </div>
                        <div className="subjects-grid-label">{subj.label}</div>
                        <div className="subjects-grid-meta">
                          {subj.soon ? 'Coming soon' : mode === 'learn'
                            ? 'Study notes'
                            : qCount > 0
                              ? `${qCount} ${mode === 'flashcard' ? 'cards' : 'questions'}`
                              : 'Coming soon'}
                        </div>
                        <div className="subjects-grid-badge" style={{ background: subj.bg, color: subj.color }}>
                          {subj.soon ? 'SOON' : mode === 'learn' ? 'STUDY' : mode === 'flashcard' ? 'REVISE' : 'READY'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* The JAMB novel card, below the grid */}
                {showNovel && !isGridExam && novelCard}
              </>
            );
          })()

        ) : (
          /* ── FLASHCARD mode for JAMB (keeps old card list style) ── */
          (() => {
            const subs = Object.entries(SUBJ)
              .filter(([id]) => id !== 'novel')
              .filter(([id]) => getDeck(id, examType).length > 0);

            if (!subs.length) {
              return (
                <div className="subjects-empty-state">
                  <div className="subjects-empty-icon"><Icon name="file" size={40} /></div>
                  <div className="subjects-empty-title">No Flashcards Available Yet</div>
                  <div className="subjects-empty-sub">Flashcard decks are being added. Check back later!</div>
                  <button className="subjects-empty-btn" onClick={() => setMode('cbt')}>Switch to CBT</button>
                </div>
              );
            }

            return (
              <div className="subjects-card-container">
                {subs.map(([id, meta]) => {
                  const count = getDeck(id, examType).length;
                  return (
                    <div
                      key={id}
                      onClick={() => handleSubjectClick(id)}
                      className="subject-card"
                      style={{ '--subject-bg': meta.bg, '--subject-color': meta.color }}
                    >
                      <div className="subject-icon" style={{ background: meta.bg, color: meta.color }}><EmojiIcon emoji={meta.icon} size={22} /></div>
                      <div className="subject-name">{meta.label}</div>
                      <div className="subject-question-count">{count} cards</div>
                      <div className="subject-status" style={{ background: LGRAY, color: GRAY }}>REVIEW</div>
                    </div>
                  );
                })}
                {showNovel && novelCard}
              </div>
            );
          })()
        )}
      </div>
    </div>
  );
}

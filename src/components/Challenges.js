// Challenges opens on demand: its question and lesson data is downloaded only when the student opens this screen,
// not as part of the first download of the app. The real screen lives in ChallengesImpl.js.
import React, { lazy, Suspense } from 'react';

const Impl = lazy(() => import('./ChallengesImpl'));

export default function Challenges(props) {
  return (
    <Suspense fallback={<div className="loading-screen" style={{ background: 'linear-gradient(160deg, #1B0A47, #7C3AED, #1B0A47)' }}><div className="loading-spinner" /></div>}>
      <Impl {...props} />
    </Suspense>
  );
}

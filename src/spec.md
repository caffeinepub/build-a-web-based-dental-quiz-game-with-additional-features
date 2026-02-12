# Specification

## Summary
**Goal:** Build a responsive web-based Dental Quiz Game with a cohesive dental-education theme, including timed randomized questions, review mode, and optional Internet Identity sign-in to persist attempts, show history, and display a global leaderboard.

**Planned changes:**
- Implement quiz UI flow: landing/start screen, randomized multiple-choice questions (4 options), answer locking with immediate feedback, score tracking, and final results screen with performance message.
- Add quiz enhancements: progress indicator, per-question configurable timer (default 20s) that auto-advances on expiry, and a results “Review answers” mode showing each question, user choice, and correct answer.
- Add Internet Identity sign-in/sign-out; allow anonymous play without persistence; persist completed attempts for signed-in users.
- Backend (single Motoko actor): serve question set; accept attempt submissions; store per-user attempt history; provide global leaderboard; use stable storage so data survives upgrades.
- Frontend pages/sections for play, leaderboard, and signed-in user history; use React Query for fetching/caching with loading/empty/error states.
- Apply a consistent friendly dental theme (not primarily blue/purple) across all screens.
- Add and render static generated image assets from `frontend/public/assets/generated` on landing/quiz screens via direct static paths.

**User-visible outcome:** Users can play a timed dental quiz on mobile/desktop with progress and feedback, see results and review answers, optionally sign in with Internet Identity to save attempts, and view a global leaderboard and their own attempt history.

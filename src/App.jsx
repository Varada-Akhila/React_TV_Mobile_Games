import React, { useState, useEffect, useRef } from 'react';
import './App.css';

import BrainMazeAdventure from './games-folder/BrainMazeAdventure';
import TVCodingGame from './games-folder/TVCodingGame';
import AnimalRescueAdventure from "./games-folder/AnimalRescueAdventure";
import GeographyExplorerTV from './games-folder/GeographyExplorerTv.jsx'
import LabExperimentTV from './games-folder/LabExperimentTV.jsx';
import StatesCapitalTVQuiz from './games-folder/StatesCapitalTVQuiz';
import OddOneOut from './games-folder/Odd-One-Out';
import TimeTeacherQuiz from './games-folder/TimeTeacherQuiz';
import MountainsQuiz from './games-folder/MountainsQuiz';
import ScientistsQuiz from './games-folder/ScientistsQuiz';
import AnimalBabiesQuiz from './games-folder/AnimalBabiesQuiz';
import NumberSeriesQuiz from './games-folder/NumberSeriesQuiz';
import TypesOfEnergyQuiz from './games-folder/TypesOfEnergyTVQuiz.jsx';

const GAMES = [
  { id:'brain_maze', name:'Brain Maze Adventure', component:BrainMazeAdventure, category:'learning', emoji:'🧠', color:'#facc15', bg:'linear-gradient(135deg,#fde68a,#facc15)',  desc:'Solve questions and escape the maze' },
  { id:'tv_coding_game', name:'TV Coding Game', component:TVCodingGame, category:'learning', emoji:'🤖', color:'#14b8a6', bg:'linear-gradient(135deg,#99f6e4,#14b8a6)', desc:'Control robot using TV remote commands' },
  { id: "animal_rescue", name: "Animal Rescue Adventure", component: AnimalRescueAdventure, category: "arcade", emoji: "🐾", color: "#22c55e", bg: "linear-gradient(135deg,#bbf7d0,#22c55e)", desc: "Rescue animals using TV remote controls" },
  { id:'geography_explorer', name:'Geography Explorer', component: GeographyExplorerTV, category:'quiz', emoji:'🌍', color:'#0ea5e9', bg:'linear-gradient(135deg,#7dd3fc,#0ea5e9)', desc:'Explore countries, flags, capitals and landmarks' },
  { id:'lab_experiment', name:'Lab Experiment', component: LabExperimentTV, category:'learning', emoji:'🧪', color:'#06b6d4', bg:'linear-gradient(135deg,#67e8f9,#0284c7)', desc:'Memorize formulas and create scientific experiments' },
  { id:'states_capitals_quiz', name:'States & Capitals Quiz', component: StatesCapitalTVQuiz, category:'quiz', emoji:'🇮🇳', color:'#8b5cf6', bg:'linear-gradient(135deg,#c4b5fd,#8b5cf6)', desc:'Learn and test Indian states and capitals' },
  { id:'odd_one_out', name:'Odd One Out', component: OddOneOut, category:'learning', emoji:'🎯', color:'#f59e0b', bg:'linear-gradient(135deg,#fde68a,#f59e0b)', desc:'Find the odd item from the given category' },
  { id:'time_teacher_quiz', name:'Time Teacher Quiz', component: TimeTeacherQuiz, category:'quiz', emoji:'⏰', color:'#06b6d4', bg:'linear-gradient(135deg,#67e8f9,#0891b2)', desc:'Learn and identify time using analog clocks' },
  { id:'mountains_quiz', name:'Mountains Quiz', component: MountainsQuiz, category:'quiz', emoji:'🏔️', color:'#3b82f6', bg:'linear-gradient(135deg,#bfdbfe,#3b82f6)', desc:'Learn world mountains, countries, continents and fun facts' },
  { id:'scientists_quiz',name:'Great Scientists Quiz', component: ScientistsQuiz, category:'quiz', emoji:'🔬', color:'#8b5cf6', bg:'linear-gradient(135deg,#c4b5fd,#7c3aed)', desc:'Learn famous scientists, inventors and discoveries' },
  { id:'animal_babies_quiz', name:'Animal Babies Quiz', component: AnimalBabiesQuiz, category:'quiz', emoji:'🐾', color:'#22c55e', bg:'linear-gradient(135deg,#bbf7d0,#22c55e)', desc:'Learn baby animal names and test your knowledge' },
  { id:'number_series_quiz', name:'Number Series Quiz', component:NumberSeriesQuiz, category:'quiz', emoji:'🔢', color:'#14b8a6', bg:'linear-gradient(135deg,#99f6e4,#14b8a6)', desc:'Learn number patterns and solve series questions' },
  {id: 'types_of_energy_quiz',name: 'Types of Energy Quiz',component:TypesOfEnergyTVQuiz, category:'Quiz',emoji: '⚡',color: '#22c55e',bg: 'linear-gradient(135deg,#bbf7d0,#22c55e)',desc: 'Explore light, heat, sound, electrical, mechanical, chemical, solar, wind, and hydro energy through fun quizzes'},
];



const CATEGORIES = [
  { id:'all',      label:'All Games', emoji:'🎮', color:'#f97316' },
  { id:'learning', label:'Learning',  emoji:'🎓', color:'#16a34a' },
  // { id:'typing',   label:'Typing',    emoji:'⌨️',  color:'#0284c7'},
  // { id:'puzzle',   label:'Puzzle',    emoji:'🧩', color:'#7c3aed' },
  { id:'arcade',   label:'Arcade',    emoji:'👾', color:'#e74c3c' },
  { id:'quiz',     label:'Quiz',      emoji:'❓', color:'#8b5cf6' },
];

const CAT_BG = {
  all:      'radial-gradient(ellipse at 0% 0%,#fff3cd,transparent 45%),radial-gradient(ellipse at 100% 100%,#fde8f0,transparent 45%),#fffdf8',
  learning: 'radial-gradient(ellipse at 0% 0%,#dcfce7,transparent 50%),radial-gradient(ellipse at 100% 100%,#f0fdf4,transparent 50%),#f6fff8',
  typing:   'radial-gradient(ellipse at 0% 0%,#dbeafe,transparent 50%),radial-gradient(ellipse at 100% 100%,#eff6ff,transparent 50%),#f5faff',
  puzzle:   'radial-gradient(ellipse at 0% 0%,#ede9fe,transparent 50%),radial-gradient(ellipse at 100% 100%,#f5f3ff,transparent 50%),#faf8ff',
  arcade:   'radial-gradient(ellipse at 0% 0%,#fee2e2,transparent 50%),radial-gradient(ellipse at 100% 100%,#fff1f2,transparent 50%),#fff6f6',
  quiz: 'radial-gradient(ellipse at 0% 0%,#ede9fe,transparent 50%),radial-gradient(ellipse at 100% 100%,#f3e8ff,transparent 50%),#faf5ff',
};

const CAT_DESCRIPTIONS = {
  all:      'All 12 games in one place',
  learning: 'Letters, words & math games',
  typing:   'Improve your typing speed',
  puzzle:   'Brain-teasing puzzle games',
  arcade:   'Fast & fun action games',
  quiz: 'Fun quizzes and knowledge challenges',
};

/* ── PAGE 1: Home — category tiles only ─────────────────────────── */
function HomePage({ onSelectCategory }) {
  const [idx, setIdx] = useState(0);

  const gameCounts = Object.fromEntries(
    CATEGORIES.map(c => [c.id, c.id === 'all' ? GAMES.length : GAMES.filter(g => g.category === c.id).length])
  );

  useEffect(() => {
    const h = (e) => {
      if (e.key === 'ArrowRight') { setIdx(i => (i+1) % CATEGORIES.length); e.preventDefault(); }
      if (e.key === 'ArrowLeft')  { setIdx(i => (i-1+CATEGORIES.length) % CATEGORIES.length); e.preventDefault(); }
      if (e.key === 'Enter' || e.key === ' ') {
        onSelectCategory(CATEGORIES[idx].id, null);
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [idx, onSelectCategory]);

  return (
    <div className="tv-home">
      <header className="tv-header">
        <div className="tv-logo">
          <span className="tv-logo-icon">🎮</span>
          <span className="tv-logo-text">GameZone TV</span>
        </div>
        <span className="tv-nav-hint">⬅ ➡ Navigate &nbsp;·&nbsp; OK to Select</span>
      </header>

      <div className="tv-home-body">
        <div className="tv-home-title">Choose a Category</div>
        <div className="tv-cat-tiles">
          {CATEGORIES.map((cat, i) => {
            const focused = idx === i;
            return (
              <div key={cat.id}
                className={`tv-cat-tile${focused ? ' focused' : ''}`}
                style={{ '--cat-color': cat.color }}
                onClick={() => { setIdx(i); onSelectCategory(cat.id, null); }}>
                <div className="tv-cat-tile-emoji">{cat.emoji}</div>
                <div className="tv-cat-tile-label">{cat.label}</div>
                <div className="tv-cat-tile-count">{gameCounts[cat.id]} games</div>
                <div className="tv-cat-tile-desc">{CAT_DESCRIPTIONS[cat.id]}</div>
                {focused && <div className="tv-cat-tile-bar" />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── PAGE 2: Category — shows games, ← on col 0 = back ─────────── */
function CategoryPage({ categoryId, highlightId, onBack, onPlayGame }) {
  const cat   = CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[0];
  const games = categoryId === 'all' ? GAMES : GAMES.filter(g => g.category === categoryId);
  const [idx, setIdx] = useState(() => Math.max(0, games.findIndex(g => g.id === highlightId)));
  const COLS = 4;

  useEffect(() => {
    const h = (e) => {
      const rows = Math.ceil(games.length / COLS);
      const row  = Math.floor(idx / COLS);
      const col  = idx % COLS;

      if (e.key === 'ArrowRight') {
        setIdx(i => (i + 1) % games.length);
        e.preventDefault();
      }
      if (e.key === 'ArrowLeft') {
        if (col === 0) {
          // Already at leftmost column — go back to home
          onBack();
        } else {
          setIdx(i => i - 1);
        }
        e.preventDefault();
      }
      if (e.key === 'ArrowDown' && row < rows - 1) {
        setIdx(i => Math.min(games.length - 1, i + COLS));
        e.preventDefault();
      }
      if (e.key === 'ArrowUp') {
        if (row === 0) {
          // Already at top row — go back to home
          onBack();
        } else {
          setIdx(i => i - COLS);
        }
        e.preventDefault();
      }
      if (e.key === 'Enter' || e.key === ' ') {
        if (games[idx]) onPlayGame(games[idx].id);
        e.preventDefault();
      }
      // Also support TV remote Back/Return keys
      if (e.key === 'GoBack' || e.key === 'XF86Back' || e.key === 'BrowserBack') {
        onBack();
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [idx, games, onBack, onPlayGame]);

  return (
    <div className="tv-cat-page" style={{ '--cat-color': cat.color, background: CAT_BG[categoryId] || CAT_BG.all }}>
      <div className="tv-cat-topbar">
        <button className="tv-back-btn" onClick={onBack}>← Back</button>
        <h1 className="tv-cat-title">{cat.emoji} {cat.label} Games</h1>
        <span className="tv-cat-subtitle">{games.length} game{games.length !== 1 ? 's' : ''}</span>
        <span className="tv-nav-hint" style={{ marginLeft: 'auto' }}>
          ⬅ on first card = Back &nbsp;·&nbsp; ⬆ on first row = Back &nbsp;·&nbsp; OK to Play
        </span>
      </div>

      <div className="tv-cat-grid-wrapper">
        <div className="tv-cat-grid">
          {games.map((game, i) => {
            const focused = idx === i;
            return (
              <div key={game.id}
                className={`tv-game-tile${focused ? ' focused' : ''}`}
                style={{ '--game-color': game.color }}
                onClick={() => { setIdx(i); onPlayGame(game.id); }}>
                <div className="tv-tile-img" style={{ background: game.bg }}>{game.emoji}</div>
                <div className="tv-tile-body">
                  <div className="tv-tile-name">{game.name}</div>
                  <div className="tv-tile-desc">{game.desc}</div>
                </div>
                <div className="tv-tile-play">{focused ? '▶ Play Now' : 'Select'}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── PAGE 3: Game Player — double-press Enter or hold Enter to exit ─ */
function GamePage({ gameId, onBack }) {
  const game = GAMES.find(g => g.id === gameId);
  const GameComponent = game?.component;

  const [showBackOverlay, setShowBackOverlay] = useState(false);
  const [overlayBtn,      setOverlayBtn]      = useState(0); // 0=YES 1=NO
  const lastEnterRef = useRef(0);
  const holdTimerRef = useRef(null);

  useEffect(() => {
    const kd = (e) => {
      // TV remote Back keys — show overlay immediately
      if (e.key === 'GoBack' || e.key === 'XF86Back' || e.key === 'BrowserBack') {
        setShowBackOverlay(true);
        setOverlayBtn(0);
        e.preventDefault();
        return;
      }

      // Overlay is visible
      if (showBackOverlay) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          setOverlayBtn(b => b === 0 ? 1 : 0);
          e.preventDefault();
        }
        if (e.key === 'Enter' || e.key === ' ') {
          if (overlayBtn === 0) onBack();
          else setShowBackOverlay(false);
          e.preventDefault();
        }
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          setShowBackOverlay(false);
          e.preventDefault();
        }
        return;
      }

      // Double-press Enter within 600ms → show overlay
      if (e.key === 'Enter') {
        const now = Date.now();
        if (now - lastEnterRef.current < 600) {
          setShowBackOverlay(true);
          setOverlayBtn(0);
          e.preventDefault();
        }
        lastEnterRef.current = now;
      }
    };

    // Hold Enter 1.5s → show overlay
    const kd_hold = (e) => {
      if (e.key === 'Enter' && !showBackOverlay) {
        holdTimerRef.current = setTimeout(() => {
          setShowBackOverlay(true);
          setOverlayBtn(0);
        }, 1500);
      }
    };
    const ku_hold = (e) => {
      if (e.key === 'Enter') clearTimeout(holdTimerRef.current);
    };

    window.addEventListener('keydown', kd);
    window.addEventListener('keydown', kd_hold);
    window.addEventListener('keyup',   ku_hold);
    return () => {
      window.removeEventListener('keydown', kd);
      window.removeEventListener('keydown', kd_hold);
      window.removeEventListener('keyup',   ku_hold);
      clearTimeout(holdTimerRef.current);
    };
  }, [onBack, showBackOverlay, overlayBtn]);

  if (!game || !GameComponent) return null;

  return (
    <div className="tv-play-page">
      <div className="tv-play-bar">
        <button className="tv-play-back" onClick={onBack}>← Back</button>
        <span className="tv-play-emoji">{game.emoji}</span>
        <span className="tv-play-title">{game.name}</span>
        <span className="tv-play-hint">Press OK × 2 to exit</span>
      </div>
      <div className="tv-play-frame">
        <GameComponent />
      </div>

      {showBackOverlay && (
        <div className="tv-back-overlay">
          <div className="tv-back-dialog">
            <div className="tv-back-dialog-title">⏸ Exit Game?</div>
            <div className="tv-back-dialog-sub">Your progress will be lost</div>
            <div className="tv-back-dialog-btns">
              <div
                className={`tv-back-dialog-btn yes${overlayBtn === 0 ? ' focused' : ''}`}
                onClick={onBack}>
                ✓ Yes, Exit
              </div>
              <div
                className={`tv-back-dialog-btn no${overlayBtn === 1 ? ' focused' : ''}`}
                onClick={() => setShowBackOverlay(false)}>
                ✕ Keep Playing
              </div>
            </div>
            <div className="tv-back-dialog-hint">◄ ► to choose &nbsp;·&nbsp; OK to confirm</div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Root ─────────────────────────────────────────────────────────── */
export default function App() {
  const [page,        setPage]        = useState('home');
  const [currentCat,  setCurrentCat]  = useState(null);
  const [highlightId, setHighlightId] = useState(null);
  const [currentGame, setCurrentGame] = useState(null);

  const goCat          = (catId, gameId = null) => { setCurrentCat(catId); setHighlightId(gameId); setPage('category'); };
  const goGame         = (gameId) => { setCurrentGame(gameId); setPage('game'); };
  const goBackFromGame = () => setPage('category');
  const goBackFromCat  = () => setPage('home');

  return (
    <>
      {page === 'home'     && <HomePage     onSelectCategory={goCat} />}
      {page === 'category' && <CategoryPage categoryId={currentCat} highlightId={highlightId} onBack={goBackFromCat} onPlayGame={goGame} />}
      {page === 'game'     && <GamePage     gameId={currentGame} onBack={goBackFromGame} />}
    </>
  );
}
'use client';

import Image from 'next/image';
import Link from 'next/link';
import StudentSidebar from '../components/StudentSidebar';
import { useEffect, useMemo, useState } from 'react';

const featuredGames = [
  {
    title: 'Smart Detective',
    subtitle: 'Use clues, solve puzzles and crack the mystery!',
    artwork: '🕵️',
    badge: 'Featured Game',
    theme: 'detective',
  },
  {
    title: 'Logic Blocks',
    subtitle: 'Match colorful blocks and unlock every level.',
    artwork: '🧩',
    badge: 'Popular Game',
    theme: 'blocks',
  },
  {
    title: 'Code Playground',
    subtitle: 'Build coding logic through playful challenges.',
    artwork: '🤖',
    badge: 'New Game',
    theme: 'coding',
  },
];

const games = [
  ['Logic Blocks', 'Level 3', 'Puzzle', '★★★★★', '🧩', 'blocks', true],
  ['Brain Connect', 'Level 4', 'Logic', '★★★★★', '🔗', 'connect', true],
  ['Smart Detective', 'Level 2', 'Adventure', '★★★★★', '🕵️', 'detective', false],
  ['Math Logic', 'Level 5', 'Math', '★★★★★', '🔢', 'math', false],
  ['Shape Solver', 'Level 5', 'Puzzle', '★★★★★', '🔷', 'shape', false],
  ['Puzzle Master', 'Level 3', 'Puzzle', '★★★★★', '🧩', 'puzzle', false],
  ['Shape Solver Pro', 'Level 3', 'Puzzle', '★★★★★', '🔺', 'shape', false],
  ['Memory Maze', 'Level 2', 'Memory', '★★★★☆', '🗺️', 'maze', false],
  ['Pattern Match', 'Level 3', 'Logic', '★★★★★', '🟦', 'pattern', false],
  ['Idea Explorer', 'Level 2', 'Puzzle', '★★★★☆', '💡', 'idea', false],
  ['Logic Blocks Plus', 'Level 3', 'Puzzle', '★★★★★', '🧩', 'blocks', false],
  ['Brain Connect Plus', 'Level 4', 'Logic', '★★★★★', '🔗', 'connect', false],
  ['Mystery Quest', 'Level 2', 'Adventure', '★★★★★', '🕵️', 'detective', false],
  ['Number Quest', 'Level 3', 'Math', '★★★★☆', '🔢', 'math', false],
  ['Pattern Match Pro', 'Level 3', 'Logic', '★★★★★', '🟩', 'pattern', false],
  ['Code Builder', 'Level 4', 'Coding', '★★★★★', '🧱', 'coding', false],
  ['Robot Route', 'Level 3', 'Coding', '★★★★★', '🤖', 'robot', false],
  ['Code Playground', 'Level 2', 'Coding', '★★★★★', '💻', 'coding', false],
  ['Path Finder', 'Level 3', 'Coding', '★★★★★', '🗺️', 'maze', false],
  ['Loop Lab', 'Level 2', 'Coding', '★★★★★', '🔁', 'loop', false],
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 9a6 6 0 0 1 12 0c0 7 2.5 7 2.5 7h-17S6 16 6 9Z" />
      <path d="M9.5 19a2.8 2.8 0 0 0 5 0" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M14 7l5 5-5 5" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 11 9-8 9 8" />
      <path d="M5.5 10v10h13V10M9 20v-6h6v6" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5Z" />
      <path d="M4 5.5v16M8 6h8" />
    </svg>
  );
}

function GameIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 8h8c3.5 0 5.8 2.7 5 6.1l-.7 3c-.5 2.1-3.2 2.7-4.5 1l-1.5-2h-4.6l-1.5 2c-1.3 1.7-4 .9-4.5-1l-.7-3C2.2 10.7 4.5 8 8 8Z" />
      <path d="M7 12v4M5 14h4M16.5 13h.1M19 15h.1" />
    </svg>
  );
}

function ProgressIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19V10M10 19V5M15 19v-7M20 19V8" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7.5" r="3.5" />
      <path d="M5.5 20c.7-4.4 2.9-6.6 6.5-6.6s5.8 2.2 6.5 6.6" />
    </svg>
  );
}

export default function GamesClient() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.documentElement.classList.add('jlg-scroll-page');
    document.body.classList.add('jlg-scroll-page');

    return () => {
      document.documentElement.classList.remove('jlg-scroll-page');
      document.body.classList.remove('jlg-scroll-page');
    };
  }, []);

  const visibleGames = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (!value) return games;

    return games.filter((game) => {
      return (
        game[0].toLowerCase().includes(value) ||
        game[1].toLowerCase().includes(value) ||
        game[2].toLowerCase().includes(value)
      );
    });
  }, [query]);

  const featuredGame = featuredGames[featuredIndex];

  function showPrevious() {
    setFeaturedIndex((current) => {
      return current === 0 ? featuredGames.length - 1 : current - 1;
    });
  }

  function showNext() {
    setFeaturedIndex((current) => {
      return current === featuredGames.length - 1 ? 0 : current + 1;
    });
  }

  return (
    <main className="jlg-page">
      <StudentSidebar
        prefix="jlg"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        openClass="is-open"
        activeClass="is-active"
        navClass="jlg-side-nav"
        childClass="jlg-child-card"
        avatarClass="jlg-avatar jlg-avatar-large"
      />

      {sidebarOpen ? (
        <button
          className="jlg-overlay"
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <section className="jlg-content">
        <header className="jlg-mobile-header">
          <button
            className="jlg-mobile-menu"
            type="button"
            aria-label="Open navigation"
            onClick={() => setSidebarOpen(true)}
          >
            <MenuIcon />
          </button>

          <h1>Games</h1>

          <div className="jlg-mobile-actions">
            <button className="jlg-bell" type="button" aria-label="Notifications">
              <BellIcon />
              <span>3</span>
            </button>
            <div className="jlg-avatar" aria-label="Arjun profile">👦</div>
          </div>
        </header>

        <div className="jlg-main">
          <header className="jlg-topbar">
            <div>
              <h1>Games</h1>
              <p>Learn through fun interactive games.</p>
            </div>

            <div className="jlg-topbar-actions">
              <label className="jlg-search">
                <span className="jlg-sr-only">Search games</span>
                <input
                  type="search"
                  placeholder="Search games..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <SearchIcon />
              </label>

              <button className="jlg-bell" type="button" aria-label="Notifications">
                <BellIcon />
                <span>3</span>
              </button>

              <div className="jlg-avatar" aria-label="Arjun profile">👦</div>
            </div>
          </header>

          <label className="jlg-mobile-search">
            <span className="jlg-sr-only">Search games</span>
            <SearchIcon />
            <input
              type="search"
              placeholder="Search games..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <SearchIcon />
          </label>

          <section className={'jlg-featured ' + featuredGame.theme}>
            <button
              className="jlg-feature-arrow is-left"
              type="button"
              aria-label="Previous featured game"
              onClick={showPrevious}
            >
              ‹
            </button>

            <div className="jlg-feature-copy">
              <span>★ {featuredGame.badge}</span>
              <h2>{featuredGame.title} <i aria-hidden="true">🔍</i></h2>
              <p>{featuredGame.subtitle}</p>

              <button type="button">
                Play Now
                <ArrowIcon />
              </button>
            </div>

            <div className="jlg-feature-art" aria-hidden="true">
              <span className="jlg-feature-character">{featuredGame.artwork}</span>
              <span className="jlg-feature-question">?</span>
              <span className="jlg-feature-shape one" />
              <span className="jlg-feature-shape two" />
              <span className="jlg-feature-shape three" />
            </div>

            <button
              className="jlg-feature-arrow is-right"
              type="button"
              aria-label="Next featured game"
              onClick={showNext}
            >
              ›
            </button>
          </section>

          <div className="jlg-feature-dots" aria-label="Featured game slides">
            {featuredGames.map((game, index) => (
              <button
                type="button"
                className={index === featuredIndex ? 'is-active' : ''}
                aria-label={'Show ' + game.title}
                key={game.title}
                onClick={() => setFeaturedIndex(index)}
              />
            ))}
          </div>

          <section className="jlg-games-section">
            <div className="jlg-section-heading">
              <h2>Recommended for You</h2>
            </div>

            {visibleGames.length ? (
              <div className="jlg-game-grid">
                {visibleGames.map((game, index) => (
                  <article className="jlg-game-card" key={game[0] + index}>
                    <div className={'jlg-game-art ' + game[5]}>
                      {game[6] ? (
                        <span className="jlg-recent">● Played Recently</span>
                      ) : null}
                      <b aria-hidden="true">{game[4]}</b>
                    </div>

                    <div className="jlg-game-copy">
                      <div className="jlg-game-name">
                        <h3>{game[0]}</h3>
                        <span>{game[2]}</span>
                      </div>

                      <p>{game[1]}</p>
                      <strong aria-label="Game rating">{game[3]}</strong>
                      <button type="button">Play</button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="jlg-empty">
                <span aria-hidden="true">🎮</span>
                <h2>No games found</h2>
                <p>Try another game name or category.</p>
              </div>
            )}
          </section>
        </div>

        <nav className="jlg-bottom-nav" aria-label="Mobile navigation">
          <Link href="/student-dashboard"><HomeIcon /><span>Home</span></Link>
          <Link href="/my-courses"><BookIcon /><span>My Courses</span></Link>
          <Link className="is-active" href="/games"><GameIcon /><span>Practice</span></Link>
          <Link href="#progress"><ProgressIcon /><span>Progress</span></Link>
          <Link href="#profile"><ProfileIcon /><span>Profile</span></Link>
        </nav>
      </section>
    </main>
  );
}

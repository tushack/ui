'use client';

import Image from 'next/image';
import Link from 'next/link';
import StudentSidebar from '../../../components/StudentSidebar';
import { useEffect, useMemo, useState } from 'react';

const courseTitles = {
  'logical-thinking': 'Logical Thinking',
  'python-coding': 'Python Coding',
  'game-development': 'Game Development',
  'cyber-safety': 'Cyber Safety',
  'ai-explorer': 'AI Explorer',
};

const games = [
  ['Logic Blocks', 'Level 3', 'Puzzle', '★★★★★', '🧩', 'blocks'],
  ['Brain Connect', 'Level 4', 'Puzzle', '★★★★★', '🔗', 'connect'],
  ['Smart Detective', 'Level 2', 'Adventure', '★★★★★', '🕵️', 'detective'],
  ['Math Logic', 'Level 5', 'Puzzle', '★★★★★', '🔢', 'math'],
  ['Sequence Master', 'Level 3', 'Puzzle', '★★★★☆', '🔷', 'sequence'],
  ['Code Builder', 'Level 4', 'Puzzle', '★★★★★', '🧱', 'code'],
  ['Number Sequence', 'Level 3', 'Puzzle', '★★★★☆', '🔢', 'numbers'],
  ['Shape Logic', 'Level 2', 'Puzzle', '★★★★★', '🔺', 'shapes'],
  ['Balance It', 'Level 3', 'Puzzle', '★★★★☆', '⚖️', 'balance'],
  ['Path Finder', 'Level 4', 'Adventure', '★★★★☆', '🗺️', 'path'],
  ['Idea Explorer', 'Level 2', 'Puzzle', '★★★★☆', '💡', 'idea'],
  ['Puzzle Master', 'Level 3', 'Puzzle', '★★★★★', '🧩', 'master'],
];

function SearchIcon() {
  return <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.2 4.2" /></svg>;
}

function BellIcon() {
  return <svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 7 2.5 7 2.5 7h-17S6 16 6 9Z" /><path d="M9.5 19a2.8 2.8 0 0 0 5 0" /></svg>;
}

function BackIcon() {
  return <svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg>;
}

export default function MoreGamesClient({ slug }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.documentElement.classList.add('jlmg-scroll');
    document.body.classList.add('jlmg-scroll');
    return () => {
      document.documentElement.classList.remove('jlmg-scroll');
      document.body.classList.remove('jlmg-scroll');
    };
  }, []);

  const courseTitle = courseTitles[slug] || 'Logical Thinking';

  const visibleGames = useMemo(() => {
    const value = query.trim().toLowerCase();
    return value
      ? games.filter((game) => (game[0] + ' ' + game[1] + ' ' + game[2]).toLowerCase().includes(value))
      : games;
  }, [query]);

  return (
    <main className="jlmg-page">
      <StudentSidebar
        prefix="jlmg"
        activeClass="active"
        navClass="jlmg-nav"
        childClass="jlmg-child"
        avatarClass="jlmg-avatar large"
      />

      <section className="jlmg-content">
        <header className="jlmg-mobile-header">
          <Link href={'/my-courses/' + slug} aria-label={'Back to ' + courseTitle}><BackIcon /></Link>
          <h1>More Games for {courseTitle}</h1>
          <span />
        </header>

        <div className="jlmg-main">
          <header className="jlmg-topbar">
            <div>
              <nav aria-label="Breadcrumb">
                <Link href="/my-courses">My Courses</Link><span>›</span>
                <Link href={'/my-courses/' + slug}>{courseTitle}</Link>
              </nav>
              <h1>More Games for {courseTitle}</h1>
            </div>

            <div className="jlmg-actions">
              <label className="jlmg-search">
                <span className="sr-only">Search games</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search games..." />
                <SearchIcon />
              </label>
              <button className="jlmg-bell" type="button" aria-label="Notifications"><BellIcon /><span>3</span></button>
              <div className="jlmg-avatar">👦</div>
            </div>
          </header>

          <section className="jlmg-grid" id="games" aria-live="polite">
            {visibleGames.map((game) => (
              <article className="jlmg-card" key={game[0]}>
                <div className={'jlmg-art ' + game[5]}>
                  <b aria-hidden="true">{game[4]}</b>
                  <i /><em />
                </div>
                <div className="jlmg-copy">
                  <div><h2>{game[0]}</h2><span>{game[2]}</span></div>
                  <p>{game[1]}</p>
                  <strong>{game[3]}</strong>
                  <button type="button">Play</button>
                </div>
              </article>
            ))}
          </section>

          {!visibleGames.length ? (
            <div className="jlmg-empty"><span>🎮</span><h2>No games found</h2><p>Try another search.</p></div>
          ) : null}
        </div>
      </section>
    </main>
  );
}

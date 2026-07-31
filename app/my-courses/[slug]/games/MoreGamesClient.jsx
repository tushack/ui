'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

const navItems = [
  ['dashboard', 'Dashboard', '/student-dashboard'],
  ['courses', 'My Courses', '/my-courses'],
  ['games', 'Games', '/games'],
  ['practice', 'Practice', '#practice'],
  ['progress', 'Progress', '#progress'],
  ['achievements', 'Achievements', '#achievements'],
  ['certificates', 'Certificates', '#certificates'],
  ['parent', 'Parent Zone', '#parent-zone'],
  ['billing', 'Billing & Plans', '#billing'],
  ['settings', 'Settings', '/settings'],
  ['support', 'Help & Support', '#support'],
];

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

const paths = {
  dashboard: ['m3 11 9-8 9 8', 'M5.5 10v10h13V10M9 20v-6h6v6'],
  courses: ['M12 3 4.5 6.8v10.4L12 21l7.5-3.8V6.8L12 3Z', 'M12 3v18M4.5 6.8 12 11l7.5-4.2'],
  games: ['M8 8h8c3.5 0 5.8 2.7 5 6.1l-.7 3c-.5 2.1-3.2 2.7-4.5 1l-1.5-2h-4.6l-1.5 2c-1.3 1.7-4 .9-4.5-1l-.7-3C2.2 10.7 4.5 8 8 8Z', 'M7 12v4M5 14h4M16.5 13h.1M19 15h.1'],
  practice: ['M5 3h10l4 4v14H5V3Z', 'M15 3v5h5M8 12h7M8 16h5'],
  progress: ['M4 20h16', 'M6 17v-5M10 17V7M14 17v-8M18 17V4'],
  achievements: ['M8 4h8v4a4 4 0 0 1-8 0V4Z', 'M8 6H4v1a5 5 0 0 0 5 5M16 6h4v1a5 5 0 0 1-5 5M12 12v5M8 21h8'],
  certificates: ['M4 5h16v13H4z', 'M8 9h8M8 13h5'],
  parent: ['M12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M5 20c.7-4.7 3-7 7-7s6.3 2.3 7 7'],
  billing: ['M3.5 6h17v13h-17z', 'M3.5 10h17M7 15h4'],
  settings: ['M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4'],
  support: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M9.8 9a2.4 2.4 0 1 1 3.7 2c-1 .7-1.5 1.2-1.5 2.5M12 17h.1'],
};

function SideIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {(paths[name] || paths.support).map((d) => <path d={d} key={d} />)}
    </svg>
  );
}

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
      <aside className="jlmg-sidebar">
        <div className="jlmg-sidebar-inner">
          <Link className="jlmg-brand" href="/student-dashboard">
            <Image src="/assets/juniorlabs-jl-logo.png" alt="" width={42} height={36} priority />
            <span>JuniorLabs</span>
          </Link>

          <nav className="jlmg-nav" aria-label="Student navigation">
            {navItems.map((item) => (
              <Link className={item[1] === 'My Courses' ? 'active' : ''} href={item[2]} key={item[1]}>
                <span><SideIcon name={item[0]} /></span>
                <b>{item[1]}</b>
              </Link>
            ))}
          </nav>

          <section className="jlmg-child">
            <div className="jlmg-avatar large">👦</div>
            <div><strong>Arjun Sharma</strong><span>Grade 5</span></div>
            <button type="button"><span>Switch Child</span><b>⇄</b></button>
          </section>
        </div>
      </aside>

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

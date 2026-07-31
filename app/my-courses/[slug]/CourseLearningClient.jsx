'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

const sidebarItems = [
  ['dashboard', 'Dashboard', '/student-dashboard'],
  ['courses', 'My Courses', '/my-courses'],
  ['games', 'Games', '/games'],
  ['practice', 'Practice', '#practice'],
  ['progress', 'Progress', '#progress'],
  ['achievements', 'Achievements', '#achievements'],
  ['certificates', 'Certificates', '#certificates'],
  ['parent', 'Parent Zone', '/parent-zone'],
  ['billing', 'Billing & Plans', '#billing'],
  ['settings', 'Settings', '/settings'],
  ['support', 'Help & Support', '#support'],
];

const courseMap = {
  'logical-thinking': {
    title: 'Logical Thinking',
    grade: 'Grade 5',
    status: 'In Progress',
    lessonNumber: 'Lesson 8',
    lessonTitle: 'Logical Puzzles',
    subtitle: 'Solve fun puzzles using logical reasoning!',
    artwork: '🧠',
    accent: 'mint',
    currentLesson: 6,
    completed: '18 / 27 Completed',
    duration: '12:30',
    difficulty: 'Easy',
    points: '+80 XP',
  },
  'python-coding': {
    title: 'Python Coding',
    grade: 'Grade 6',
    status: 'In Progress',
    lessonNumber: 'Lesson 5',
    lessonTitle: 'Loops and Patterns',
    subtitle: 'Use loops to create repeated patterns in Python.',
    artwork: '🐍',
    accent: 'blue',
    currentLesson: 5,
    completed: '12 / 30 Completed',
    duration: '14:20',
    difficulty: 'Easy',
    points: '+90 XP',
  },
  'game-development': {
    title: 'Game Development',
    grade: 'Grade 6',
    status: 'Not Started',
    lessonNumber: 'Lesson 1',
    lessonTitle: 'Meet the Game World',
    subtitle: 'Discover the basic building blocks of a fun game.',
    artwork: '🎮',
    accent: 'violet',
    currentLesson: 1,
    completed: '0 / 24 Completed',
    duration: '11:45',
    difficulty: 'Easy',
    points: '+70 XP',
  },
  'cyber-safety': {
    title: 'Cyber Safety',
    grade: 'Grade 5',
    status: 'In Progress',
    lessonNumber: 'Lesson 3',
    lessonTitle: 'Safe Passwords',
    subtitle: 'Learn how strong passwords protect your digital world.',
    artwork: '🛡️',
    accent: 'lavender',
    currentLesson: 3,
    completed: '9 / 30 Completed',
    duration: '10:15',
    difficulty: 'Easy',
    points: '+75 XP',
  },
  'ai-explorer': {
    title: 'AI Explorer',
    grade: 'Grade 7',
    status: 'Not Started',
    lessonNumber: 'Lesson 1',
    lessonTitle: 'What Is Artificial Intelligence?',
    subtitle: 'Explore how smart machines learn and solve problems.',
    artwork: '🤖',
    accent: 'sky',
    currentLesson: 1,
    completed: '0 / 25 Completed',
    duration: '13:10',
    difficulty: 'Easy',
    points: '+85 XP',
  },
};

const lessons = [
  ['1.', 'What Is Logic?', '05:12', 'done'],
  ['2.', 'Patterns Around Us', '07:45', 'done'],
  ['3.', 'Sequence and Order', '06:30', 'done'],
  ['4.', 'Solve the Pattern', '08:20', 'done'],
  ['5.', 'Mini Quiz 1', '05:00', 'done'],
  ['6.', 'Logical Puzzles', '12:30', 'current'],
  ['7.', 'Real Life Logic', '09:15', 'next'],
  ['8.', 'Module 1 Quiz', '06:00', 'locked'],
  ['9.', 'Challenge Time', '10:40', 'locked'],
];

const games = [
  ['🧩', 'Logic Blocks', 'Level 3', 'Puzzle', '★★★★★', 'blocks'],
  ['🔗', 'Brain Connect', 'Level 4', 'Puzzle', '★★★★☆', 'connect'],
  ['🕵️', 'Smart Detective', 'Level 2', 'Adventure', '★★★★★', 'detective'],
  ['🔢', 'Math Logic', 'Level 5', 'Puzzle', '★★★★★', 'math'],
];

function SidebarIcon({ name }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'dashboard':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <path d="m3 11 9-8 9 8" />
          <path d="M5.5 10v10h13V10M9 20v-6h6v6" />
        </svg>
      );

    case 'courses':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <path d="M12 3 4.5 6.8v10.4L12 21l7.5-3.8V6.8L12 3Z" />
          <path d="M12 3v18M4.5 6.8 12 11l7.5-4.2" />
        </svg>
      );

    case 'games':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <path d="M8 8h8c3.5 0 5.8 2.7 5 6.1l-.7 3c-.5 2.1-3.2 2.7-4.5 1l-1.5-2h-4.6l-1.5 2c-1.3 1.7-4 .9-4.5-1l-.7-3C2.2 10.7 4.5 8 8 8Z" />
          <path d="M7 12v4M5 14h4M16.5 13h.1M19 15h.1" />
        </svg>
      );

    case 'practice':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <path d="M5 3h10l4 4v14H5V3Z" />
          <path d="M15 3v5h5M8 12h7M8 16h5" />
          <path d="m15.5 17.5 3.8-3.8 1 1-3.8 3.8-1.8.8.8-1.8Z" />
        </svg>
      );

    case 'progress':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <path d="M4 20h16" />
          <path d="M6 17v-5M10 17V7M14 17v-8M18 17V4" />
        </svg>
      );

    case 'achievements':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
          <path d="M8 6H4v1a5 5 0 0 0 5 5M16 6h4v1a5 5 0 0 1-5 5" />
          <path d="M12 12v5M8 21h8M9 17h6v4H9z" />
        </svg>
      );

    case 'certificates':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <rect x="4" y="5" width="16" height="13" rx="2" />
          <path d="M8 9h8M8 13h5" />
          <path d="m15.5 17 1.5 4 1.5-2 2 .5-1.5-4" />
        </svg>
      );

    case 'parent':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <circle cx="12" cy="7" r="3.2" />
          <path d="M5 20c.7-4.7 3-7 7-7s6.3 2.3 7 7" />
        </svg>
      );

    case 'billing':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <rect x="3.5" y="6" width="17" height="13" rx="2" />
          <path d="M3.5 10h17M7 15h4" />
          <path d="M8 6V4h8v2" />
        </svg>
      );

    case 'settings':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.8 9a2.4 2.4 0 1 1 3.7 2c-1 .7-1.5 1.2-1.5 2.5M12 17h.1" />
        </svg>
      );
  }
}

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

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 5-7 7 7 7" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8 5 11 7-11 7V5Z" />
    </svg>
  );
}

export default function CourseLearningClient({ slug }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('jlcl-scroll-page');
    document.body.classList.add('jlcl-scroll-page');

    return () => {
      document.documentElement.classList.remove('jlcl-scroll-page');
      document.body.classList.remove('jlcl-scroll-page');
    };
  }, []);

  const course = useMemo(function getCourse() {
    return courseMap[slug] || courseMap['logical-thinking'];
  }, [slug]);

  return (
    <main className="jlcl-page">
      <aside className={sidebarOpen ? 'jlcl-sidebar is-open' : 'jlcl-sidebar'}>
        <div className="jlcl-sidebar-inner">
          <Link className="jlcl-brand" href="/student-dashboard">
            <Image
              src="/assets/juniorlabs-jl-logo.png"
              alt=""
              width={42}
              height={36}
              priority
            />
            <span>JuniorLabs</span>
          </Link>

          <nav className="jlcl-side-nav" aria-label="Student navigation">
            {sidebarItems.map(function renderSidebarItem(item) {
              return (
                <Link
                  className={item[1] === 'My Courses' ? 'is-active' : ''}
                  href={item[2]}
                  key={item[1]}
                  onClick={function closeSidebar() {
                    setSidebarOpen(false);
                  }}
                >
                  <span aria-hidden="true">
                    <SidebarIcon name={item[0]} />
                  </span>
                  <b>{item[1]}</b>
                </Link>
              );
            })}
          </nav>

          <section className="jlcl-child-card">
            <div className="jlcl-avatar jlcl-avatar-large" aria-hidden="true">👦</div>
            <div>
              <strong>Arjun Sharma</strong>
              <span>Grade 5</span>
            </div>

            <button type="button">
              <span>Switch Child</span>
              <b aria-hidden="true">⇄</b>
            </button>
          </section>
        </div>
      </aside>

      {sidebarOpen ? (
        <button
          className="jlcl-overlay"
          type="button"
          aria-label="Close navigation"
          onClick={function closeNavigation() {
            setSidebarOpen(false);
          }}
        />
      ) : null}

      <section className="jlcl-content">
        <header className="jlcl-mobile-header">
          <Link href="/my-courses" aria-label="Back to My Courses">
            <BackIcon />
          </Link>

          <h1>{course.title}</h1>

          <button type="button" aria-label="More course options">⋮</button>
        </header>

        <div className="jlcl-main">
          <header className="jlcl-topbar">
            <div className="jlcl-title-area">
              <nav aria-label="Breadcrumb">
                <Link href="/my-courses">My Courses</Link>
                <span aria-hidden="true">›</span>
                <span>{course.title}</span>
              </nav>

              <div>
                <Link href="/my-courses" aria-label="Back to My Courses">
                  <BackIcon />
                </Link>
                <h1>{course.title}</h1>
                <span className="jlcl-status">{course.status}</span>
              </div>
            </div>

            <div className="jlcl-top-actions">
              <label className="jlcl-search">
                <span className="jlcl-sr-only">Search lessons</span>
                <input type="search" placeholder="Search anything..." />
                <SearchIcon />
              </label>

              <button className="jlcl-bell" type="button" aria-label="Notifications">
                <BellIcon />
                <span>3</span>
              </button>

              <div className="jlcl-avatar" aria-label="Arjun profile">👦</div>
            </div>
          </header>

          <section className="jlcl-learning-grid">
            <div>
              <section className={'jlcl-video-card ' + course.accent}>
                <div className="jlcl-video-copy">
                  <span>{course.lessonNumber}</span>
                  <h2>{course.lessonTitle}</h2>
                  <p>{course.subtitle}</p>
                </div>

                <div className="jlcl-video-art" aria-hidden="true">
                  <span className="jlcl-main-character">{course.artwork}</span>
                  <span className="jlcl-puzzle jlcl-puzzle-one">🧩</span>
                  <span className="jlcl-puzzle jlcl-puzzle-two">🧩</span>
                  <span className="jlcl-puzzle jlcl-puzzle-three">🧩</span>
                </div>

                <button className="jlcl-center-play" type="button" aria-label="Play lesson video">
                  <PlayIcon />
                </button>

                <div className="jlcl-player-controls">
                  <button type="button" aria-label="Play"><PlayIcon /></button>
                  <button type="button" aria-label="Replay lesson">↻</button>
                  <span>04:25 / {course.duration}</span>
                  <i />
                  <span>1x</span>
                  <button type="button" aria-label="Video settings">⚙</button>
                  <button type="button" aria-label="Full screen">⛶</button>
                </div>
              </section>

              <nav className="jlcl-tabs" aria-label="Lesson information">
                {['Overview', 'Notes'].map(function renderTab(tab) {
                  return (
                    <button
                      type="button"
                      className={activeTab === tab ? 'is-active' : ''}
                      key={tab}
                      onClick={function selectTab() {
                        setActiveTab(tab);
                      }}
                    >
                      {tab}
                    </button>
                  );
                })}
              </nav>

              {activeTab === 'Overview' ? (
                <section className="jlcl-about">
                  <div>
                    <h2>About this Lesson</h2>
                    <p>
                      In this lesson, you will learn how to solve logical puzzles
                      using different techniques and improve your reasoning skills.
                    </p>
                  </div>

                  <div className="jlcl-metrics">
                    <article>
                      <b aria-hidden="true">◷</b>
                      <strong>{course.duration}</strong>
                      <span>Duration</span>
                    </article>

                    <article>
                      <b aria-hidden="true">▥</b>
                      <strong>{course.difficulty}</strong>
                      <span>Difficulty</span>
                    </article>

                    <article>
                      <b aria-hidden="true">✹</b>
                      <strong>{course.points}</strong>
                      <span>Points</span>
                    </article>
                  </div>
                </section>
              ) : (
                <section className="jlcl-notes">
                  <h2>Lesson Notes</h2>
                  <textarea
                    aria-label="Lesson notes"
                    placeholder="Write your lesson notes here..."
                  />
                  <button type="button">Save Notes</button>
                </section>
              )}
            </div>

            <aside className="jlcl-lessons-panel">
              <div className="jlcl-lessons-heading">
                <h2>Lessons</h2>
                <span>{course.completed}</span>
              </div>

              <ol>
                {lessons.map(function renderLesson(lesson) {
                  return (
                    <li className={lesson[3]} key={lesson[1]}>
                      <span>{lesson[0]}</span>
                      <b>{lesson[1]}</b>
                      <small>{lesson[2]}</small>
                      <i aria-hidden="true">
                        {lesson[3] === 'done'
                          ? '✓'
                          : lesson[3] === 'current'
                            ? '▶'
                            : lesson[3] === 'locked'
                              ? '🔒'
                              : '○'}
                      </i>
                    </li>
                  );
                })}
              </ol>

              <button className="jlcl-more-lessons" type="button">
                <span>More Lessons</span>
                <span aria-hidden="true">⌄</span>
              </button>
            </aside>
          </section>

          <section className="jlcl-mobile-about">
            <nav className="jlcl-mobile-tabs" aria-label="Lesson information">
              {['Overview', 'Notes'].map(function renderMobileTab(tab) {
                return (
                  <button
                    type="button"
                    className={activeTab === tab ? 'is-active' : ''}
                    key={tab}
                    onClick={function selectMobileTab() {
                      setActiveTab(tab);
                    }}
                  >
                    {tab}
                  </button>
                );
              })}
            </nav>

            {activeTab === 'Overview' ? (
              <>
                <section>
                  <h2>About this Lesson</h2>
                  <p>
                    In this lesson, you will learn how to solve logical puzzles
                    using different techniques and improve your reasoning skills.
                  </p>
                </section>

                <div className="jlcl-mobile-metrics">
                  <article>
                    <b>◷</b>
                    <strong>{course.duration}</strong>
                    <span>Duration</span>
                  </article>

                  <article>
                    <b>▥</b>
                    <strong>{course.difficulty}</strong>
                    <span>Difficulty</span>
                  </article>

                  <article>
                    <b>✹</b>
                    <strong>{course.points}</strong>
                    <span>Points</span>
                  </article>
                </div>
              </>
            ) : (
              <section className="jlcl-notes">
                <h2>Lesson Notes</h2>
                <textarea
                  aria-label="Lesson notes"
                  placeholder="Write your lesson notes here..."
                />
                <button type="button">Save Notes</button>
              </section>
            )}
          </section>

          <section className="jlcl-mobile-lessons">
            <div className="jlcl-lessons-heading">
              <h2>Lessons</h2>
              <span>{course.completed}</span>
            </div>

            <ol>
              {lessons.map(function renderMobileLesson(lesson) {
                return (
                  <li className={lesson[3]} key={lesson[1]}>
                    <span>{lesson[0]}</span>
                    <b>{lesson[1]}</b>
                    <small>{lesson[2]}</small>
                    <i aria-hidden="true">
                      {lesson[3] === 'done'
                        ? '✓'
                        : lesson[3] === 'current'
                          ? '▶'
                          : lesson[3] === 'locked'
                            ? '🔒'
                            : '○'}
                    </i>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="jlcl-games" id="games">
            <div className="jlcl-section-heading">
              <h2>Try More Games</h2>
              <Link href={'/my-courses/' + slug + '/games'}>View All</Link>
            </div>

            <div className="jlcl-game-grid">
              {games.map(function renderGame(game) {
                return (
                  <article className="jlcl-game-card" key={game[1]}>
                    <div className={'jlcl-game-art ' + game[5]}>
                      <b aria-hidden="true">{game[0]}</b>
                    </div>

                    <div className="jlcl-game-copy">
                      <div>
                        <h3>{game[1]}</h3>
                        <span>{game[3]}</span>
                      </div>

                      <p>{game[2]}</p>
                      <strong aria-label="Five star rating">{game[4]}</strong>
                      <button type="button">Play</button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        <footer className="jlcl-mobile-footer">
          <button type="button">
            Next Lesson
            <ArrowIcon />
          </button>
        </footer>
      </section>
    </main>
  );
}

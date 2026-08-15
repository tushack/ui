'use client';

import Image from 'next/image';
import Link from 'next/link';
import StudentSidebar from '../../components/StudentSidebar';
import { useEffect, useMemo, useState } from 'react';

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
      <StudentSidebar
        prefix="jlcl"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        openClass="is-open"
        activeClass="is-active"
        navClass="jlcl-side-nav"
        childClass="jlcl-child-card"
        avatarClass="jlcl-avatar jlcl-avatar-large"
      />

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

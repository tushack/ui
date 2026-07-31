'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

const sidebarItems = [
  ['dashboard', 'Dashboard', '/student-dashboard'],
  ['courses', 'My Courses', '/my-courses'],
  ['games', 'Games', '#games'],
  ['practice', 'Practice', '#practice'],
  ['progress', 'Progress', '#progress'],
  ['achievements', 'Achievements', '#achievements'],
  ['certificates', 'Certificates', '#certificates'],
  ['parent', 'Parent Zone', '#parent-zone'],
  ['billing', 'Billing & Plans', '#billing'],
  ['settings', 'Settings', '#settings'],
  ['support', 'Help & Support', '#support'],
];

const courses = [
  {
    slug: 'logical-thinking',
    title: 'Logical Thinking',
    grade: 'Grade 5',
    status: 'In Progress',
    progress: 65,
    lessons: '18 / 27 Lessons',
    description: 'Build strong problem-solving skills with fun logic games and puzzles.',
    artwork: '🧠',
    theme: 'mint',
    button: 'Continue',
  },
  {
    slug: 'python-coding',
    title: 'Python Coding',
    grade: 'Grade 6',
    status: 'In Progress',
    progress: 40,
    lessons: '12 / 30 Lessons',
    description: 'Learn Python programming from basics to advanced concepts.',
    artwork: '🐍',
    theme: 'blue',
    button: 'Continue',
  },
  {
    slug: 'game-development',
    title: 'Game Development',
    grade: 'Grade 6',
    status: 'Not Started',
    progress: 0,
    lessons: '0 / 24 Lessons',
    description: 'Create your own games and bring your ideas to life.',
    artwork: '🎮',
    theme: 'violet',
    button: 'Start Course',
  },
  {
    slug: 'cyber-safety',
    title: 'Cyber Safety',
    grade: 'Grade 5',
    status: 'In Progress',
    progress: 30,
    lessons: '9 / 30 Lessons',
    description: 'Learn how to stay safe and smart in the digital world.',
    artwork: '🛡️',
    theme: 'lavender',
    button: 'Continue',
  },
  {
    slug: 'ai-explorer',
    title: 'AI Explorer',
    grade: 'Grade 7',
    status: 'Not Started',
    progress: 0,
    lessons: '0 / 25 Lessons',
    description: 'Explore artificial intelligence and learn how it works.',
    artwork: '🤖',
    theme: 'sky',
    button: 'Start Course',
  },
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

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16M7 12h10M10 18h4" />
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

function MoreIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  );
}

export default function MyCoursesClient() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.documentElement.classList.add('jlmc-scroll-page');
    document.body.classList.add('jlmc-scroll-page');

    return () => {
      document.documentElement.classList.remove('jlmc-scroll-page');
      document.body.classList.remove('jlmc-scroll-page');
    };
  }, []);

  const visibleCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesFilter =
        activeFilter === 'All' ||
        course.status === activeFilter ||
        (activeFilter === 'Completed' && course.progress === 100);

      const searchable =
        course.title + ' ' + course.grade + ' ' + course.description;

      return matchesFilter &&
        searchable.toLowerCase().includes(query.trim().toLowerCase());
    });
  }, [activeFilter, query]);

  return (
    <main className="jlmc-page">
      <aside className={sidebarOpen ? 'jlmc-sidebar is-open' : 'jlmc-sidebar'}>
        <div className="jlmc-sidebar-inner">
          <Link className="jlmc-brand" href="/student-dashboard">
            <Image
              src="/assets/juniorlabs-jl-logo.png"
              alt=""
              width={42}
              height={36}
              priority
            />
            <span>JuniorLabs</span>
          </Link>

          <nav className="jlmc-side-nav" aria-label="Student navigation">
            {sidebarItems.map((item) => (
              <Link
                className={item[1] === 'My Courses' ? 'is-active' : ''}
                href={item[2]}
                key={item[1]}
                onClick={() => setSidebarOpen(false)}
              >
                <span aria-hidden="true"><SidebarIcon name={item[0]} /></span>
                <b>{item[1]}</b>
              </Link>
            ))}
          </nav>

          <section className="jlmc-child-card">
            <div className="jlmc-avatar jlmc-avatar-large" aria-hidden="true">👦</div>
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
          className="jlmc-overlay"
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <section className="jlmc-content">
        <header className="jlmc-mobile-header">
          <button
            type="button"
            className="jlmc-mobile-menu"
            aria-label="Open navigation"
            onClick={() => setSidebarOpen(true)}
          >
            <MenuIcon />
          </button>

          <Link className="jlmc-mobile-brand" href="/student-dashboard">
            <Image
              src="/assets/juniorlabs-jl-logo.png"
              alt=""
              width={32}
              height={28}
            />
            <span>JuniorLabs</span>
          </Link>

          <div className="jlmc-mobile-actions">
            <button className="jlmc-bell" type="button" aria-label="Notifications">
              <BellIcon />
              <span>3</span>
            </button>
            <div className="jlmc-avatar" aria-label="Arjun profile">👦</div>
          </div>
        </header>

        <div className="jlmc-main">
          <header className="jlmc-topbar">
            <div>
              <h1>My Courses</h1>
              <p>Continue learning and track your progress.</p>
            </div>

            <div className="jlmc-topbar-actions">
              <label className="jlmc-search">
                <span className="jlmc-sr-only">Search courses</span>
                <input
                  type="search"
                  placeholder="Search courses..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <SearchIcon />
              </label>

              <button className="jlmc-bell" type="button" aria-label="Notifications">
                <BellIcon />
                <span>3</span>
              </button>

              <div className="jlmc-avatar" aria-label="Arjun profile">👦</div>
            </div>
          </header>

          <section className="jlmc-mobile-title">
            <h1>My Courses</h1>
            <div>
              <button type="button" aria-label="Search"><SearchIcon /></button>
              <button type="button" aria-label="Filter"><FilterIcon /></button>
            </div>
          </section>

          <section className="jlmc-toolbar" aria-label="Course filters">
            <div className="jlmc-filter-tabs">
              {['All', 'In Progress', 'Not Started', 'Completed'].map((filter) => (
                <button
                  type="button"
                  className={activeFilter === filter ? 'is-active' : ''}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="jlmc-sort-tools">
              <button type="button">
                Recently Accessed
                <span aria-hidden="true">⌄</span>
              </button>
              <button type="button" aria-label="More filters"><FilterIcon /></button>
            </div>
          </section>

          <section className="jlmc-course-list" aria-live="polite">
            {visibleCourses.length ? (
              visibleCourses.map((course) => (
                <article className="jlmc-course-row" key={course.slug}>
                  <div
                    className={'jlmc-course-art ' + course.theme}
                    aria-hidden="true"
                  >
                    <b>{course.artwork}</b>
                  </div>

                  <div className="jlmc-course-copy">
                    <div className="jlmc-course-heading">
                      <div>
                        <h2>{course.title}</h2>
                        <p>{course.grade}</p>
                      </div>

                      <span className={course.status === 'Not Started' ? 'jlmc-status neutral' : 'jlmc-status'}>
                        {course.status}
                      </span>
                    </div>

                    <p className="jlmc-description">{course.description}</p>

                    <div className="jlmc-progress-row">
                      <div>
                        <span><i style={{ width: course.progress + '%' }} /></span>
                        <b>{course.progress}% Complete</b>
                      </div>
                      <small>{course.lessons}</small>
                    </div>
                  </div>

                  <div className="jlmc-course-actions">
                    <button
                      type="button"
                      className={course.progress === 0 ? 'jlmc-course-button is-start' : 'jlmc-course-button'}
                    >
                      {course.button}
                      <ArrowIcon />
                    </button>
                    <button type="button" aria-label={'More options for ' + course.title}>⋮</button>
                  </div>
                </article>
              ))
            ) : (
              <div className="jlmc-empty">
                <span aria-hidden="true">📚</span>
                <h2>No courses found</h2>
                <p>Try another search term or filter.</p>
              </div>
            )}
          </section>

          <footer className="jlmc-encouragement">
            <span aria-hidden="true">🎓</span>
            <strong>Keep learning, keep growing!</strong>
            <p>✨ You&apos;re doing amazing! ✨</p>
          </footer>
        </div>

        <nav className="jlmc-bottom-nav" aria-label="Mobile navigation">
          <Link href="/student-dashboard"><HomeIcon /><span>Home</span></Link>
          <Link className="is-active" href="/my-courses"><BookIcon /><span>My Courses</span></Link>
          <Link href="#games"><GameIcon /><span>Games</span></Link>
          <Link href="#progress"><ProgressIcon /><span>Progress</span></Link>
          <Link href="#more"><MoreIcon /><span>More</span></Link>
        </nav>
      </section>
    </main>
  );
}

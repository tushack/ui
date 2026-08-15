'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import StudentSidebar from '../../components/StudentSidebar';

const COURSE_DATA = {
  'logical-thinking': {
    title: 'Logical Thinking',
    grade: 'Grade 5',
    description:
      'Build strong reasoning skills with fun activities on patterns, sequencing, puzzles, and problem-solving. Think smart. Solve better. Grow every day!',
    progress: 72,
    completedLessons: 17,
    totalLessons: 24,
    games: 8,
    quizzes: 6,
    projects: 4,
    completedProjects: 2,
    level: 'Beginner',
    weeks: 12,
    xp: '2,350',
  },
  'python-coding': {
    title: 'Python Coding',
    grade: 'Grade 6',
    description:
      'Learn Python programming from basics to advanced concepts through interactive lessons, coding challenges and projects.',
    progress: 40,
    completedLessons: 12,
    totalLessons: 30,
    games: 8,
    quizzes: 7,
    projects: 5,
    completedProjects: 1,
    level: 'Beginner',
    weeks: 14,
    xp: '1,460',
  },
  'game-development': {
    title: 'Game Development',
    grade: 'Grade 6',
    description:
      'Create your own games and bring your ideas to life while learning design, logic and interactive programming.',
    progress: 0,
    completedLessons: 0,
    totalLessons: 24,
    games: 10,
    quizzes: 5,
    projects: 6,
    completedProjects: 0,
    level: 'Beginner',
    weeks: 12,
    xp: '0',
  },
  'cyber-safety': {
    title: 'Cyber Safety',
    grade: 'Grade 5',
    description:
      'Learn how to stay safe and smart in the digital world with child-friendly lessons and real-world activities.',
    progress: 30,
    completedLessons: 9,
    totalLessons: 30,
    games: 7,
    quizzes: 6,
    projects: 3,
    completedProjects: 1,
    level: 'Beginner',
    weeks: 10,
    xp: '980',
  },
};

const modules = [
  {
    title: 'Patterns Around Us',
    lessons: '6 Lessons',
    time: '1h 45m',
    state: 'complete',
  },
  {
    title: 'Sequencing and Order',
    lessons: '5 Lessons',
    time: '1h 20m',
    state: 'current',
  },
  {
    title: 'Logic Puzzles',
    lessons: '7 Lessons',
    time: '2h 10m',
    state: 'locked',
  },
  {
    title: 'Problem Solving in Real Life',
    lessons: '6 Lessons',
    time: '1h 30m',
    state: 'locked',
  },
];

const games = [
  {
    title: 'Pattern Quest',
    level: 'Level 1',
    image: '/assets/course-overview-game-1.png',
  },
  {
    title: 'Sequence Sprint',
    level: 'Level 1',
    image: '/assets/course-overview-game-2.png',
  },
  {
    title: 'Logic Builder',
    level: 'Level 2',
    image: '/assets/course-overview-game-3.png',
  },
  {
    title: 'Puzzle Pyramid',
    level: 'Level 2',
    image: '/assets/course-overview-game-4.png',
  },
  {
    title: 'Code the Path',
    level: 'Level 3',
    image: '/assets/course-overview-game-5.png',
  },
  {
    title: 'What Comes Next?',
    level: 'Level 1',
    image: '/assets/course-overview-game-6.png',
  },
];

const achievementBadges = [
  '/assets/course-overview-badge-1.png',
  '/assets/course-overview-badge-2.png',
  '/assets/course-overview-badge-3.png',
  '/assets/course-overview-badge-4.png',
];

function Icon({ name, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'search':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
      );

    case 'star':
      return (
        <svg {...common}>
          <path d="m12 3 2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.7-5 2.7 1-5.6-4.1-4 5.6-.8L12 3Z" />
        </svg>
      );

    case 'bell':
      return (
        <svg {...common}>
          <path d="M6 9a6 6 0 0 1 12 0c0 6 2.4 7 2.4 7H3.6S6 15 6 9Z" />
          <path d="M9.5 19a2.8 2.8 0 0 0 5 0" />
        </svg>
      );

    case 'chevron-down':
      return (
        <svg {...common}>
          <path d="m7 9 5 5 5-5" />
        </svg>
      );

    case 'chevron-right':
      return (
        <svg {...common}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      );

    case 'home':
      return (
        <svg {...common}>
          <path d="m3 11 9-8 9 8" />
          <path d="M5.5 10v10h13V10M9 20v-6h6v6" />
        </svg>
      );

    case 'book':
      return (
        <svg {...common}>
          <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5Z" />
          <path d="M4 5.5v16M8 6h8" />
        </svg>
      );

    case 'gamepad':
      return (
        <svg {...common}>
          <path d="M8 8h8c3.5 0 5.8 2.7 5 6.1l-.7 3c-.5 2.1-3.2 2.7-4.5 1l-1.5-2h-4.6l-1.5 2c-1.3 1.7-4 .9-4.5-1l-.7-3C2.2 10.7 4.5 8 8 8Z" />
          <path d="M7 12v4M5 14h4M16.5 13h.1M19 15h.1" />
        </svg>
      );

    case 'quiz':
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="16" rx="2" />
          <path d="M9.8 9a2.2 2.2 0 1 1 3.4 1.8c-.9.6-1.2 1.1-1.2 2M12 16h.1" />
        </svg>
      );

    case 'flask':
      return (
        <svg {...common}>
          <path d="M9 3h6M10 3v5l-5 9.2A2.5 2.5 0 0 0 7.2 21h9.6a2.5 2.5 0 0 0 2.2-3.8L14 8V3" />
          <path d="M7.5 16h9" />
        </svg>
      );

    case 'chart':
      return (
        <svg {...common}>
          <path d="M4 20h16" />
          <path d="M7 17v-4M12 17V9M17 17V5" />
        </svg>
      );

    case 'calendar':
      return (
        <svg {...common}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 9h16" />
        </svg>
      );

    case 'play':
      return (
        <svg {...common}>
          <path d="m9 6 9 6-9 6V6Z" />
        </svg>
      );

    case 'download':
      return (
        <svg {...common}>
          <path d="M12 3v11" />
          <path d="m8 10 4 4 4-4" />
          <path d="M5 18v2h14v-2" />
        </svg>
      );

    case 'check':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 2.4 2.4L16 9" />
        </svg>
      );

    case 'lock':
      return (
        <svg {...common}>
          <rect x="5" y="10" width="14" height="10" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>
      );

    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );

    case 'party':
      return (
        <svg {...common}>
          <path d="m4 20 5-14 9 9-14 5Z" />
          <path d="m9 6 9 9" />
          <path d="M15 5c1-2 3-2 4-1M18 10c2 0 3-1 3-3M11 3l1 2" />
        </svg>
      );

    case 'rocket':
      return (
        <svg {...common}>
          <path d="M14 4c3-2 5-1 6 0 1 1 2 3 0 6l-6 6-6-6 6-6Z" />
          <path d="m9 15-3 1-2 4 4-2 1-3ZM15 9h.1" />
        </svg>
      );

    case 'chat':
      return (
        <svg {...common}>
          <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-5 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
          <path d="M8 11h.1M12 11h.1M16 11h.1" />
        </svg>
      );

    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );

    default:
      return null;
  }
}

function CourseStat({ icon, value, label, iconClass = '' }) {
  return (
    <div className="jlco-stat">
      <span className={'jlco-stat-icon ' + iconClass}>
        <Icon name={icon} size={23} />
      </span>

      <div>
        <strong>{value}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}

export default function CourseOverviewClient({ slug }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedModule, setExpandedModule] = useState(-1);

  useEffect(() => {
    document.documentElement.classList.add('jlco-scroll-root');
    document.body.classList.add('jlco-scroll-root');

    return () => {
      document.documentElement.classList.remove('jlco-scroll-root');
      document.body.classList.remove('jlco-scroll-root');
    };
  }, []);

  const course = useMemo(
    () => COURSE_DATA[slug] || COURSE_DATA['logical-thinking'],
    [slug]
  );

  return (
    <main className="jlco-page">
      <StudentSidebar
        prefix="jlco"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        openClass="is-open"
        activeClass="is-active"
        navClass="jlco-side-nav"
        childClass="jlco-child-card"
        avatarClass="jlco-avatar-large"
      />

      {sidebarOpen ? (
        <button
          className="jlco-overlay"
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <section className="jlco-content">
        <header className="jlco-mobile-topbar">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setSidebarOpen(true)}
          >
            <Icon name="menu" size={22} />
          </button>

          <Link href="/student-dashboard">
            <Image
              src="/assets/juniorlabs-jl-logo.png"
              alt=""
              width={32}
              height={28}
            />
            <span>JuniorLabs</span>
          </Link>

          <button
            className="jlco-mobile-notification"
            type="button"
            aria-label="Notifications"
          >
            <Icon name="bell" size={21} />
            <span>3</span>
          </button>
        </header>

        <header className="jlco-topbar">
          <label className="jlco-search">
            <Icon name="search" size={17} />
            <input
              type="search"
              aria-label="Search courses, lessons and games"
              placeholder="Search for courses, lessons, games..."
            />
            <Icon name="search" size={18} />
          </label>

          <div className="jlco-top-actions">
            <div className="jlco-xp">
              <span><Icon name="star" size={18} /></span>
              <strong>{course.xp} XP</strong>
            </div>

            <button
              className="jlco-notification"
              type="button"
              aria-label="Notifications"
            >
              <Icon name="bell" size={21} />
              <span>3</span>
            </button>

            <button className="jlco-profile" type="button">
              <Image
                src="/assets/child-arjun.png"
                alt="Arjun"
                width={40}
                height={40}
              />
              <span>
                <strong>Arjun</strong>
                <small>Grade 5</small>
              </span>
              <Icon name="chevron-down" size={15} />
            </button>
          </div>
        </header>

        <div className="jlco-workspace">
          <section className="jlco-main-column">
            <nav className="jlco-breadcrumb" aria-label="Breadcrumb">
              <Link href="/student-dashboard" aria-label="Dashboard">
                <Icon name="home" size={16} />
              </Link>
              <Icon name="chevron-right" size={13} />
              <Link href="/my-courses">My Courses</Link>
              <Icon name="chevron-right" size={13} />
              <span>{course.title}</span>
            </nav>

            <section className="jlco-course-overview">
              <div className="jlco-course-image">
                <Image
                  src="/assets/course-overview-hero.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 280px"
                />
              </div>

              <div className="jlco-course-copy">
                <h1>{course.title}</h1>

                <div className="jlco-course-tags">
                  <span>{course.grade}</span>
                  <span className="is-progress">
                    <i />
                    {course.progress > 0 ? 'In Progress' : 'Not Started'}
                  </span>
                </div>

                <p>{course.description}</p>

                <div className="jlco-stat-grid">
                  <CourseStat
                    icon="book"
                    value={course.totalLessons}
                    label="Lessons"
                    iconClass="book"
                  />
                  <CourseStat
                    icon="gamepad"
                    value={course.games}
                    label="Games"
                    iconClass="game"
                  />
                  <CourseStat
                    icon="quiz"
                    value={course.quizzes}
                    label="Quizzes"
                    iconClass="quiz"
                  />
                  <CourseStat
                    icon="flask"
                    value={course.projects}
                    label="Projects"
                    iconClass="project"
                  />
                  <CourseStat
                    icon="chart"
                    value={course.level}
                    label="Level"
                    iconClass="level"
                  />
                  <CourseStat
                    icon="calendar"
                    value={course.weeks}
                    label="Weeks"
                    iconClass="calendar"
                  />
                </div>
              </div>
            </section>

            <section className="jlco-progress-card">
              <div className="jlco-progress-left">
                <span className="jlco-party-icon">
                  <Icon name="party" size={36} />
                </span>

                <div>
                  <small>Your Progress</small>
                  <strong>{course.progress}%</strong>
                  <span>Completed</span>
                </div>
              </div>

              <div className="jlco-progress-center">
                <div>
                  <span>{course.completedLessons} of {course.totalLessons} lessons completed</span>
                </div>

                <div
                  className="jlco-progress-track"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={course.progress}
                >
                  <i style={{ width: course.progress + '%' }} />
                </div>
              </div>

              <div className="jlco-progress-actions">
                <Link href={'/my-courses/' + slug}>
                  <Icon name="play" size={16} />
                  <span>Continue Learning</span>
                </Link>

                <Link href={'/my-courses/' + slug}>
                  <span>Go to Last Lesson</span>
                  <Icon name="chevron-right" size={14} />
                </Link>
              </div>
            </section>

            <div className="jlco-information-row">
              <article className="jlco-info-card">
                <h2>About this Course</h2>

                <p>
                  {course.title} helps learners build practical skills through interactive lessons, guided activities, games and hands-on projects. The course is designed to support steady progress, confidence and independent learning.
                </p>

                <span className="jlco-info-rocket" aria-hidden="true">
                  <Icon name="rocket" size={54} />
                </span>
              </article>

              <article className="jlco-info-card jlco-learn-card">
                <h2>What You&apos;ll Learn</h2>

                <ul>
                  <li>Identify and complete patterns</li>
                  <li>Understand sequencing and order</li>
                  <li>Solve logic puzzles and brain teasers</li>
                  <li>Apply reasoning in everyday situations</li>
                  <li>Build step-by-step problem solving skills</li>
                </ul>

                <Image
                  className="jlco-brain-art"
                  src="/assets/course-overview-brain.png"
                  alt=""
                  width={149}
                  height={128}
                />
              </article>
            </div>

            <section className="jlco-course-content-card">
              <header>
                <h2>Course Content</h2>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedModule(expandedModule === -1 ? 0 : -1)
                  }
                >
                  <span>
                    {expandedModule === -1 ? 'Expand All' : 'Collapse All'}
                  </span>
                  <Icon name="chevron-down" size={14} />
                </button>
              </header>

              <div className="jlco-module-list">
                {modules.map((module, index) => {
                  const expanded = expandedModule === index;

                  return (
                    <article
                      key={module.title}
                      className={
                        module.state === 'current' ? 'is-current' : ''
                      }
                    >
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() =>
                          setExpandedModule(expanded ? -1 : index)
                        }
                      >
                        <span
                          className={
                            'jlco-module-status ' + module.state
                          }
                        >
                          {module.state === 'complete' ? (
                            <Icon name="check" size={16} />
                          ) : module.state === 'current' ? (
                            <Icon name="play" size={14} />
                          ) : (
                            <Icon name="lock" size={15} />
                          )}
                        </span>

                        <strong>{index + 1}.</strong>
                        <b>{module.title}</b>
                        <small>{module.lessons}</small>

                        <span className="jlco-module-time">
                          <Icon name="clock" size={14} />
                          {module.time}
                        </span>

                        <Icon name="chevron-down" size={14} />
                      </button>

                      {expanded ? (
                        <div className="jlco-module-details">
                          Guided lessons, visual examples and practice
                          activities for {module.title.toLowerCase()}.
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="jlco-games-card">
              <header>
                <h2>Included Games</h2>
                <Link href={'/my-courses/' + slug + '/games'}>
                  View All Games
                </Link>
              </header>

              <div className="jlco-game-grid">
                {games.map((game) => (
                  <article key={game.title}>
                    <div className="jlco-game-image">
                      <Image
                        src={game.image}
                        alt=""
                        fill
                        sizes="145px"
                      />
                    </div>

                    <div>
                      <span className="jlco-game-icon">
                        <Icon name="gamepad" size={14} />
                      </span>

                      <strong>{game.title}</strong>
                      <small>{game.level}</small>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </section>

          
        </div>
      </section>
    </main>
  );
}

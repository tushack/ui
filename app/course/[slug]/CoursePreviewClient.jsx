'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import StudentSidebar from '../../components/StudentSidebar';

const COURSE_DATA = {
  'logical-thinking': {
    title: 'Logical Thinking',
    category: 'Logical Reasoning',
    grade: 'Grade 5',
    ages: 'Ages 10–11',
    description:
      'Build strong reasoning skills with fun activities on patterns, sequencing, puzzles, and problem-solving. Think smart. Solve better. Grow every day!',
    lessons: 24,
    games: 8,
    quizzes: 6,
    projects: 4,
    level: 'Beginner',
    weeks: 12,
    price: 499,
    originalPrice: 999,
  },
  'python-coding': {
    title: 'Python Coding',
    category: 'Coding Fundamentals',
    grade: 'Grade 6',
    ages: 'Ages 11–12',
    description:
      'Learn Python programming from basics to advanced concepts through interactive lessons, coding activities and hands-on projects.',
    lessons: 30,
    games: 8,
    quizzes: 7,
    projects: 5,
    level: 'Beginner',
    weeks: 14,
    price: 599,
    originalPrice: 1199,
  },
  'game-development': {
    title: 'Game Development',
    category: 'Creative Coding',
    grade: 'Grade 6',
    ages: 'Ages 11–12',
    description:
      'Create your own games and bring your ideas to life while developing creativity, coding logic and interactive design skills.',
    lessons: 24,
    games: 10,
    quizzes: 5,
    projects: 6,
    level: 'Beginner',
    weeks: 12,
    price: 599,
    originalPrice: 1199,
  },
  'cyber-safety': {
    title: 'Cyber Safety',
    category: 'Digital Safety',
    grade: 'Grade 5',
    ages: 'Ages 10–11',
    description:
      'Learn safe online habits, privacy basics and smart digital choices through practical child-friendly lessons and activities.',
    lessons: 30,
    games: 7,
    quizzes: 6,
    projects: 3,
    level: 'Beginner',
    weeks: 10,
    price: 499,
    originalPrice: 999,
  },
};

const learnItems = [
  'Identify and complete patterns',
  'Apply reasoning in everyday situations',
  'Understand sequencing and order',
  'Build step-by-step problem solving skills',
  'Solve logic puzzles and brain teasers',
  'Think critically and make better decisions',
];

const previewModules = [
  ['Patterns Around Us', '5 Lessons'],
  ['Sequencing and Order', '5 Lessons'],
  ['Logic Puzzles', '7 Lessons'],
  ['Problem Solving in Real Life', '7 Lessons'],
];

function Icon({ name, size = 20 }) {
  const p = {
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
      return <svg {...p}><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>;
    case 'star':
      return <svg {...p}><path d="m12 3 2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.7-5 2.7 1-5.6-4.1-4 5.6-.8L12 3Z"/></svg>;
    case 'bell':
      return <svg {...p}><path d="M6 9a6 6 0 0 1 12 0c0 6 2.4 7 2.4 7H3.6S6 15 6 9Z"/><path d="M9.5 19a2.8 2.8 0 0 0 5 0"/></svg>;
    case 'down':
      return <svg {...p}><path d="m7 9 5 5 5-5"/></svg>;
    case 'right':
      return <svg {...p}><path d="m9 6 6 6-6 6"/></svg>;
    case 'home':
      return <svg {...p}><path d="m3 11 9-8 9 8"/><path d="M5.5 10v10h13V10M9 20v-6h6v6"/></svg>;
    case 'book':
      return <svg {...p}><path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5Z"/><path d="M4 5.5v16M8 6h8"/></svg>;
    case 'game':
      return <svg {...p}><path d="M8 8h8c3.5 0 5.8 2.7 5 6.1l-.7 3c-.5 2.1-3.2 2.7-4.5 1l-1.5-2h-4.6l-1.5 2c-1.3 1.7-4 .9-4.5-1l-.7-3C2.2 10.7 4.5 8 8 8Z"/><path d="M7 12v4M5 14h4M16.5 13h.1M19 15h.1"/></svg>;
    case 'quiz':
      return <svg {...p}><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9.8 9a2.2 2.2 0 1 1 3.4 1.8c-.9.6-1.2 1.1-1.2 2M12 16h.1"/></svg>;
    case 'flask':
      return <svg {...p}><path d="M9 3h6M10 3v5l-5 9.2A2.5 2.5 0 0 0 7.2 21h9.6a2.5 2.5 0 0 0 2.2-3.8L14 8V3"/><path d="M7.5 16h9"/></svg>;
    case 'chart':
      return <svg {...p}><path d="M4 20h16"/><path d="M7 17v-4M12 17V9M17 17V5"/></svg>;
    case 'calendar':
      return <svg {...p}><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 9h16"/></svg>;
    case 'check':
      return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="m8 12 2.4 2.4L16 9"/></svg>;
    case 'lock':
      return <svg {...p}><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>;
    case 'heart':
      return <svg {...p}><path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/></svg>;
    case 'bag':
      return <svg {...p}><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>;
    case 'language':
      return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.3 2.4 3.5 5.4 3.5 9S14.3 18.6 12 21M12 3c-2.3 2.4-3.5 5.4-3.5 9S9.7 18.6 12 21"/></svg>;
    case 'infinity':
      return <svg {...p}><path d="M7.5 8.5c-2.5 0-4.5 1.6-4.5 3.5s2 3.5 4.5 3.5c2.4 0 4-1.8 5.5-3.5 1.5-1.7 3.1-3.5 5.5-3.5 2.5 0 4.5 1.6 4.5 3.5s-2 3.5-4.5 3.5c-2.4 0-4-1.8-5.5-3.5-1.5-1.7-3.1-3.5-5.5-3.5Z"/></svg>;
    case 'certificate':
      return <svg {...p}><circle cx="12" cy="10" r="5"/><path d="m9 14-1 7 4-2 4 2-1-7"/></svg>;
    case 'shield':
      return <svg {...p}><path d="M12 3 5.5 6v5.8c0 4.7 2.8 7.9 6.5 9.2 3.7-1.3 6.5-4.5 6.5-9.2V6L12 3Z"/><path d="m9.5 11.8 1.6 1.6 3.6-3.8"/></svg>;
    case 'chat':
      return <svg {...p}><path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-5 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M8 11h.1M12 11h.1M16 11h.1"/></svg>;
    case 'menu':
      return <svg {...p}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
    case 'play':
      return <svg {...p}><path d="m9 6 9 6-9 6V6Z"/></svg>;
    case 'bulb':
      return <svg {...p}><path d="M9 18h6M10 21h4"/><path d="M8.3 14.6A7 7 0 1 1 15.7 14.6C14.6 15.5 14 16.3 14 18h-4c0-1.7-.6-2.5-1.7-3.4Z"/><path d="M12 3V1M4.9 5.9 3.5 4.5M19.1 5.9l1.4-1.4M2 12H0M24 12h-2"/></svg>;
    default:
      return null;
  }
}

function Stat({ icon, value, label, tone }) {
  return (
    <div className="jlcp-stat">
      <span className={tone}>
        <Icon name={icon} size={22} />
      </span>
      <div>
        <strong>{value}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}

export default function CoursePreviewClient({ slug }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('jlcp-scroll-root');
    document.body.classList.add('jlcp-scroll-root');

    return () => {
      document.documentElement.classList.remove('jlcp-scroll-root');
      document.body.classList.remove('jlcp-scroll-root');
    };
  }, []);

  const course = useMemo(
    () => COURSE_DATA[slug] || COURSE_DATA['logical-thinking'],
    [slug]
  );

  const discount = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  );

  return (
    <main className="jlcp-page">
      <StudentSidebar
        prefix="jlcp"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        openClass="is-open"
        activeClass="is-active"
        navClass="jlcp-side-nav"
        childClass="jlcp-child-card"
        avatarClass="jlcp-avatar-large"
      />

      {sidebarOpen ? (
        <button
          className="jlcp-overlay"
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <section className="jlcp-content">
        <header className="jlcp-mobile-topbar">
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
              width={30}
              height={27}
            />
            <span>JuniorLabs</span>
          </Link>

          <button type="button" aria-label="Notifications">
            <Icon name="bell" size={21} />
            <span>3</span>
          </button>
        </header>

        <header className="jlcp-topbar">
          <label className="jlcp-search">
            <Icon name="search" size={17} />
            <input
              type="search"
              aria-label="Search courses, lessons and games"
              placeholder="Search for courses, lessons, games..."
            />
            <Icon name="search" size={18} />
          </label>

          <div className="jlcp-top-actions">
            <div className="jlcp-xp">
              <Icon name="star" size={18} />
              <strong>2,350 XP</strong>
            </div>

            <button
              type="button"
              className="jlcp-notification"
              aria-label="Notifications"
            >
              <Icon name="bell" size={21} />
              <span>3</span>
            </button>

            <button className="jlcp-profile" type="button">
              <span className="jlcp-profile-avatar">AS</span>
              <span>
                <strong>Arjun</strong>
                <small>Grade 5</small>
              </span>
              <Icon name="down" size={14} />
            </button>
          </div>
        </header>

        <div className="jlcp-workspace">
          <section className="jlcp-main-column">
            <nav className="jlcp-breadcrumb" aria-label="Breadcrumb">
              <Link href="/student-dashboard" aria-label="Dashboard">
                <Icon name="home" size={15} />
              </Link>
              <Link href="/my-courses">Courses</Link>
              <Icon name="right" size={12} />
              <span>{course.title}</span>
            </nav>

            <section className="jlcp-hero-card">
              <div className="jlcp-hero-image">
                <Image
                  src="/assets/course-overview-hero.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 290px"
                />
              </div>

              <div className="jlcp-hero-copy">
                <span className="jlcp-category">{course.category}</span>
                <h1>{course.title}</h1>

                <div className="jlcp-tags">
                  <span>{course.grade}</span>
                  <span>{course.ages}</span>
                </div>

                <p>{course.description}</p>

                <div className="jlcp-stats">
                  <Stat icon="book" value={course.lessons} label="Lessons" tone="blue" />
                  <Stat icon="game" value={course.games} label="Games" tone="purple" />
                  <Stat icon="quiz" value={course.quizzes} label="Quizzes" tone="pink" />
                  <Stat icon="flask" value={course.projects} label="Projects" tone="indigo" />
                  <Stat icon="chart" value={course.level} label="Level" tone="green" />
                  <Stat icon="calendar" value={course.weeks} label="Weeks" tone="calendar" />
                </div>
              </div>
            </section>

            <section className="jlcp-learn-card">
              <div>
                <h2>What You&apos;ll Learn</h2>

                <div className="jlcp-learning-grid">
                  {learnItems.map((item) => (
                    <p key={item}>
                      <span><Icon name="check" size={15} /></span>
                      <b>{item}</b>
                    </p>
                  ))}
                </div>
              </div>

              <div className="jlcp-bulb-art" aria-hidden="true">
                <Icon name="bulb" size={88} />
              </div>
            </section>

            <section className="jlcp-overview-card">
              <h2>Course Overview</h2>

              <p>
                This course is designed to strengthen logical reasoning and
                problem-solving abilities through interactive lessons,
                engaging games, and real-life challenges.
              </p>

              <div className="jlcp-overview-stats">
                <Stat icon="calendar" value={course.weeks + ' Weeks'} label="Duration" tone="calendar" />
                <Stat icon="chart" value={course.level} label="Level" tone="green" />
                <Stat icon="language" value="English" label="Language" tone="sky" />
                <Stat icon="certificate" value="Yes" label="Certificate" tone="orange" />
                <Stat icon="infinity" value="Lifetime" label="Access" tone="purple" />
              </div>
            </section>

            <section className="jlcp-content-preview">
              <header>
                <h2>Course Content Preview</h2>
                <span>{course.lessons} Lessons</span>
              </header>

              <div className="jlcp-preview-list">
                {previewModules.map((module, index) => (
                  <article key={module[0]}>
                    <span className="jlcp-preview-play">
                      <Icon name="play" size={13} />
                    </span>
                    <strong>{index + 1}.</strong>
                    <b>{module[0]}</b>
                    <small>{module[1]}</small>
                    <span className="jlcp-lock">
                      <Icon name="lock" size={14} />
                    </span>
                  </article>
                ))}
              </div>

              <button className="jlcp-curriculum-button" type="button">
                <span>View Full Curriculum</span>
                <Icon name="down" size={15} />
              </button>

              <Image
                className="jlcp-preview-brain"
                src="/assets/course-overview-brain.png"
                alt=""
                width={110}
                height={100}
              />
            </section>

            <aside className="jlcp-security-note">
              <span><Icon name="shield" size={19} /></span>
              <div>
                <strong>Safe &amp; Secure Learning Environment</strong>
                <p>Your child&apos;s progress and data are always protected.</p>
              </div>
            </aside>
          </section>

          <aside className="jlcp-right-rail">
            <section className="jlcp-purchase-card">
              <span className="jlcp-not-purchased">Not Purchased</span>
              <p>Get unlimited access to this course.</p>

              <div className="jlcp-price-row">
                <strong>₹{course.price}</strong>
                <del>₹{course.originalPrice}</del>
                <span>{discount}% OFF</span>
              </div>

              <ul>
                <li><Icon name="check" size={15} /> Full course access</li>
                <li><Icon name="check" size={15} /> All lessons, games &amp; quizzes</li>
                <li><Icon name="check" size={15} /> Earn XP and achievements</li>
                <li><Icon name="check" size={15} /> Certificate of completion</li>
              </ul>

              <Link className="jlcp-buy-button" href={'/course/' + slug + '/cart'}>
                <Icon name="bag" size={16} />
                <span>Buy Now</span>
              </Link>

              <button
                className={wishlisted ? 'jlcp-wishlist-button is-active' : 'jlcp-wishlist-button'}
                type="button"
                onClick={() => setWishlisted((value) => !value)}
              >
                <Icon name="heart" size={16} />
                <span>{wishlisted ? 'Added to Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </section>

            <section className="jlcp-highlights-card">
              <h2>Course Highlights</h2>

              <div className="jlcp-highlight-row">
                <span className="purple"><Icon name="book" size={18} /></span>
                <div><strong>{course.lessons} Interactive Lessons</strong><p>Learn with animations &amp; examples</p></div>
              </div>

              <div className="jlcp-highlight-row">
                <span className="slate"><Icon name="game" size={18} /></span>
                <div><strong>{course.games} Fun Games</strong><p>Practice while having fun</p></div>
              </div>

              <div className="jlcp-highlight-row">
                <span className="pink"><Icon name="quiz" size={18} /></span>
                <div><strong>{course.quizzes} Quizzes</strong><p>Test your knowledge</p></div>
              </div>

              <div className="jlcp-highlight-row">
                <span className="green"><Icon name="flask" size={18} /></span>
                <div><strong>{course.projects} Hands-on Projects</strong><p>Apply what you learn</p></div>
              </div>

              <div className="jlcp-highlight-row">
                <span className="orange"><Icon name="certificate" size={18} /></span>
                <div><strong>Certificate</strong><p>Show off your achievement</p></div>
              </div>
            </section>

            <section className="jlcp-help-card">
              <div>
                <h2>Need Help?</h2>
                <p>Chat with our mentors if you have any questions.</p>

                <button type="button">
                  <Icon name="chat" size={15} />
                  <span>Chat Now</span>
                </button>
              </div>

              <Image
                src="/assets/course-overview-robot.png"
                alt=""
                width={90}
                height={110}
              />
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const navItems = [
  ['⌂', 'Dashboard', '#dashboard'],
  ['◇', 'My Courses', '#courses'],
  ['🎮', 'Games', '#quick-actions'],
  ['✎', 'Practice', '#practice'],
  ['▥', 'Progress', '#progress'],
  ['🏆', 'Achievements', '#achievements'],
  ['▣', 'Certificates', '#certificates'],
  ['♙', 'Parent Zone', '#parent-zone'],
  ['▤', 'Billing & Plans', '#billing'],
  ['⚙', 'Settings', '#settings'],
  ['?', 'Help & Support', '#support'],
];

const courses = [
  ['In Progress', 'Logical Thinking', 'Grade 5', 65, 'Continue Lesson 8', '🧠', 'mint'],
  ['In Progress', 'Python Coding', 'Grade 6', 40, 'Continue Lesson 5', '🐍', 'blue'],
  ['Not Started', 'Game Development', 'Grade 6', 0, 'Start Course', '🎮', 'violet'],
  ['In Progress', 'Cyber Safety', 'Grade 5', 30, 'Continue Lesson 3', '🛡️', 'lavender'],
];

const achievements = [
  ['🏅', 'Quiz Master', 'Completed 10 quizzes', '+100 XP', 'orange'],
  ['🛡️', 'Code Explorer', 'Wrote your first code', '+150 XP', 'green'],
  ['🏆', 'Lesson Champion', 'Completed 20 lessons', '+200 XP', 'gold'],
  ['🎮', 'Game Lover', 'Played 5 games', '+100 XP', 'teal'],
];

function Icon({ type }) {
  if (type === 'search') return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.2 4.2"/></svg>;
  if (type === 'bell') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 7 2.5 7 2.5 7h-17S6 16 6 9Z"/><path d="M9.5 19a2.8 2.8 0 0 0 5 0"/></svg>;
  if (type === 'arrow') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M14 7l5 5-5 5"/></svg>;
  if (type === 'menu') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
  if (type === 'home') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8"/><path d="M5.5 10v10h13V10M9 20v-6h6v6"/></svg>;
  if (type === 'book') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5Z"/><path d="M4 5.5v16M8 6h8"/></svg>;
  if (type === 'game') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8h8c3.5 0 5.8 2.7 5 6.1l-.7 3c-.5 2.1-3.2 2.7-4.5 1l-1.5-2h-4.6l-1.5 2c-1.3 1.7-4 .9-4.5-1l-.7-3C2.2 10.7 4.5 8 8 8Z"/><path d="M7 12v4M5 14h4M16.5 13h.1M19 15h.1"/></svg>;
  if (type === 'progress') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19V10M10 19V5M15 19v-7M20 19V8"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>;
}

function NotificationButton() {
  return <button className="sd-notification" type="button" aria-label="Notifications"><Icon type="bell"/><span>3</span></button>;
}

export default function StudentDashboard() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('sd-scroll');
    document.body.classList.add('sd-scroll');
    return () => {
      document.documentElement.classList.remove('sd-scroll');
      document.body.classList.remove('sd-scroll');
    };
  }, []);

  return (
    <main className="sd-page" id="dashboard">
      <aside className={menuOpen ? 'sd-sidebar open' : 'sd-sidebar'}>
        <div className="sd-sidebar-inner">
          <Link className="sd-brand" href="/student-dashboard">
            <Image src="/assets/juniorlabs-jl-logo.png" alt="" width={44} height={38} priority />
            <span>JuniorLabs</span>
          </Link>

          <nav className="sd-side-nav" aria-label="Student dashboard navigation">
            {navItems.map((item, index) => (
              <Link className={index === 0 ? 'active' : ''} href={item[2]} key={item[1]} onClick={() => setMenuOpen(false)}>
                <span aria-hidden="true"><SidebarIcon name={item[0]} /></span><b>{item[1]}</b>
              </Link>
            ))}
          </nav>

          <section className="sd-child-card">
            <div className="sd-avatar large" aria-hidden="true">👦</div>
            <div><strong>Arjun Sharma</strong><span>Grade 5</span></div>
            <button type="button">Switch Child <span aria-hidden="true">⇄</span></button>
          </section>
        </div>
      </aside>

      {menuOpen ? <button className="sd-overlay" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} /> : null}

      <section className="sd-content">
        <header className="sd-mobile-header">
          <button className="sd-menu-button" type="button" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Icon type="menu"/></button>
          <Link className="sd-mobile-brand" href="/student-dashboard">
            <Image src="/assets/juniorlabs-jl-logo.png" alt="" width={34} height={30} priority />
            <span>JuniorLabs</span>
          </Link>
          <NotificationButton />
        </header>

        <div className="sd-main">
          <header className="sd-topbar">
            <div><h1>Welcome back, Arjun! <span>👋</span></h1><p>Ready to continue your learning adventure?</p></div>
            <div className="sd-top-actions">
              <label className="sd-search"><span className="sd-sr">Search</span><input type="search" placeholder="Search anything..."/><Icon type="search"/></label>
              <NotificationButton />
              <div className="sd-avatar" aria-label="Arjun profile">👦</div>
            </div>
          </header>

          <section className="sd-mobile-welcome">
            <div><h1>Hi, Arjun! <span>👋</span></h1><p>Let&apos;s continue your learning journey.</p></div>
            <div className="sd-avatar mobile" aria-hidden="true">👦</div>
          </section>

          <section className="sd-hero" id="progress">
            <div className="sd-hero-copy">
              <span className="sd-champion"><b>🏅</b> Keep going, Champion! 🏆</span>
              <p>You&apos;re doing great! Complete 3 more lessons to unlock a new achievement.</p>
              <Link href="#courses">Continue Learning <Icon type="arrow"/></Link>
            </div>

            <div className="sd-hero-art" aria-hidden="true">
              <span className="sd-float code">&lt;/&gt;</span><span className="sd-float bot">🤖</span><span className="sd-float idea">💡</span><span className="sd-float puzzle">🧩</span>
              <Image src="/assets/juniorlabs-learning.webp" alt="" width={1200} height={800} priority sizes="(max-width: 980px) 0px, 44vw" />
            </div>

            <aside className="sd-progress-panel">
              <h2>Your Progress</h2>
              <div className="sd-progress-summary"><div className="sd-ring"><span>72%</span></div><p>Overall Progress</p></div>
              <ul>
                <li><span>◉</span><b>Lessons Completed</b><strong>36/50</strong></li>
                <li><span>▣</span><b>Quizzes Completed</b><strong>18/25</strong></li>
                <li><span>🎮</span><b>Games Played</b><strong>12/20</strong></li>
                <li><span>🏅</span><b>Certificates Earned</b><strong>6/15</strong></li>
              </ul>
            </aside>
          </section>

          <section className="sd-mobile-progress"><div className="sd-ring mobile-ring"><span>72%</span></div><strong>Overall Progress</strong></section>

          <section className="sd-section" id="courses">
            <div className="sd-heading"><h2>Continue Learning</h2><Link href="#courses">View All</Link></div>
            <div className="sd-course-grid">
              {courses.map((course) => (
                <article className="sd-course" key={course[1]}>
                  <div className={'sd-course-art ' + course[6]}><span className={course[0] === 'Not Started' ? 'sd-status neutral' : 'sd-status'}>{course[0]}</span><b>{course[5]}</b></div>
                  <div className="sd-course-info">
                    <h3>{course[1]}</h3><p>{course[2]}</p>
                    <div className="sd-course-progress"><span><i style={{ width: course[3] + '%' }} /></span><strong>{course[3]}%</strong></div>
                    <Link className={course[3] === 0 ? 'sd-course-button start' : 'sd-course-button'} href="#courses">{course[4]} {course[3] > 0 ? <Icon type="arrow"/> : null}</Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="sd-dots" aria-hidden="true"><i className="active"/><i/></div>
          </section>

          <section className="sd-section" id="quick-actions">
            <div className="sd-heading"><h2>Quick Actions</h2></div>
            <Link className="sd-quick-card" href="#games"><b>🎮</b><div><strong>Play Games</strong><span>Learning is fun with games</span></div><i>›</i></Link>
          </section>

          <section className="sd-section" id="achievements">
            <div className="sd-heading"><h2>Recent Achievements</h2><Link href="#achievements">View All</Link></div>
            <div className="sd-achievement-grid">
              {achievements.map((item) => (
                <article className="sd-achievement" key={item[1]}><b className={item[4]}>{item[0]}</b><div><h3>{item[1]}</h3><p>{item[2]}</p><strong>{item[3]}</strong></div></article>
              ))}
            </div>
          </section>
        </div>

        <nav className="sd-bottom-nav" aria-label="Mobile dashboard navigation">
          <Link className="active" href="#dashboard"><Icon type="home"/><span>Home</span></Link>
          <Link href="#courses"><Icon type="book"/><span>My Courses</span></Link>
          <Link href="#quick-actions"><Icon type="game"/><span>Games</span></Link>
          <Link href="#progress"><Icon type="progress"/><span>Progress</span></Link>
          <Link href="#more"><Icon type="more"/><span>More</span></Link>
        </nav>
      </section>
    </main>
  );
}

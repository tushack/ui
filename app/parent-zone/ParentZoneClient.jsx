'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const navItems = [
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

const children = [
  { avatar: '👦', name: 'Arjun Sharma', grade: 'Grade 5', progress: 78, lessons: '48 / 61' },
  { avatar: '👧', name: 'Ananya Sharma', grade: 'Grade 3', progress: 62, lessons: '31 / 50' },
  { avatar: '🧒', name: 'Vihaan Sharma', grade: 'Grade 1', progress: 45, lessons: '18 / 40' },
];

const activities = [
  ['👦', 'Arjun', 'completed a Math lesson', 'Fractions and Decimals', 'Today', '10:30 AM'],
  ['👧', 'Ananya', 'earned 3 stars', 'Spelling Challenge', 'Today', '9:15 AM'],
  ['🧒', 'Vihaan', 'completed a Science quiz', 'Plants and Animals', 'Yesterday', '5:40 PM'],
  ['👦', 'Arjun', 'practiced for 20 minutes', 'Math Practice', 'Yesterday', '4:10 PM'],
  ['👧', 'Ananya', 'unlocked a new badge', 'Word Wizard', 'Apr 27', '3:20 PM'],
];

function Icon({ name }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

  if (name === 'dashboard') return <svg viewBox="0 0 24 24" {...p}><path d="m3 11 9-8 9 8"/><path d="M5.5 10v10h13V10M9 20v-6h6v6"/></svg>;
  if (name === 'courses') return <svg viewBox="0 0 24 24" {...p}><path d="M12 3 4.5 6.8v10.4L12 21l7.5-3.8V6.8L12 3Z"/><path d="M12 3v18M4.5 6.8 12 11l7.5-4.2"/></svg>;
  if (name === 'games') return <svg viewBox="0 0 24 24" {...p}><path d="M8 8h8c3.5 0 5.8 2.7 5 6.1l-.7 3c-.5 2.1-3.2 2.7-4.5 1l-1.5-2h-4.6l-1.5 2c-1.3 1.7-4 .9-4.5-1l-.7-3C2.2 10.7 4.5 8 8 8Z"/><path d="M7 12v4M5 14h4M16.5 13h.1M19 15h.1"/></svg>;
  if (name === 'practice') return <svg viewBox="0 0 24 24" {...p}><path d="M5 3h10l4 4v14H5V3Z"/><path d="M15 3v5h5M8 12h7M8 16h5"/></svg>;
  if (name === 'progress') return <svg viewBox="0 0 24 24" {...p}><path d="M4 20h16"/><path d="M6 17v-5M10 17V7M14 17v-8M18 17V4"/></svg>;
  if (name === 'achievements') return <svg viewBox="0 0 24 24" {...p}><path d="M8 4h8v4a4 4 0 0 1-8 0V4Z"/><path d="M8 6H4v1a5 5 0 0 0 5 5M16 6h4v1a5 5 0 0 1-5 5"/><path d="M12 12v5M8 21h8M9 17h6v4H9z"/></svg>;
  if (name === 'certificates') return <svg viewBox="0 0 24 24" {...p}><rect x="4" y="5" width="16" height="13" rx="2"/><path d="M8 9h8M8 13h5"/><path d="m15.5 17 1.5 4 1.5-2 2 .5-1.5-4"/></svg>;
  if (name === 'parent') return <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="7" r="3.2"/><path d="M5 20c.7-4.7 3-7 7-7s6.3 2.3 7 7"/></svg>;
  if (name === 'billing') return <svg viewBox="0 0 24 24" {...p}><rect x="3.5" y="6" width="17" height="13" rx="2"/><path d="M3.5 10h17M7 15h4M8 6V4h8v2"/></svg>;
  if (name === 'settings') return <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>;
  return <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 1 1 3.7 2c-1 .7-1.5 1.2-1.5 2.5M12 17h.1"/></svg>;
}

function SearchIcon() {
  return <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.2 4.2"/></svg>;
}

function BellIcon() {
  return <svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 7 2.5 7 2.5 7h-17S6 16 6 9Z"/><path d="M9.5 19a2.8 2.8 0 0 0 5 0"/></svg>;
}

function MenuIcon() {
  return <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
}

function SummaryIcon({ type }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (type === 'children') return <svg viewBox="0 0 24 24" {...p}><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20c.6-4.2 2.6-6.3 5.5-6.3s4.9 2.1 5.5 6.3M13.5 15.2c.8-.8 1.9-1.2 3.3-1.2 2.5 0 4.1 1.8 4.7 5.5"/></svg>;
  if (type === 'book') return <svg viewBox="0 0 24 24" {...p}><path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5Z"/><path d="M4 5.5v16M8 6h8"/></svg>;
  if (type === 'time') return <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
  return <svg viewBox="0 0 24 24" {...p}><path d="M8 4h8v4a4 4 0 0 1-8 0V4Z"/><path d="M8 6H4v1a5 5 0 0 0 5 5M16 6h4v1a5 5 0 0 1-5 5"/><path d="M12 12v5M8 21h8M9 17h6v4H9z"/></svg>;
}

function ArrowIcon() {
  return <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>;
}

export default function ParentZoneClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reminders, setReminders] = useState(true);
  const [reports, setReports] = useState(true);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    document.documentElement.classList.add('jlpz-scroll');
    document.body.classList.add('jlpz-scroll');
    return () => {
      document.documentElement.classList.remove('jlpz-scroll');
      document.body.classList.remove('jlpz-scroll');
    };
  }, []);

  return (
    <main className="jlpz-page">
      <aside className={menuOpen ? 'jlpz-sidebar open' : 'jlpz-sidebar'}>
        <div className="jlpz-sidebar-inner">
          <Link className="jlpz-brand" href="/student-dashboard">
            <Image src="/assets/juniorlabs-jl-logo.png" alt="" width={42} height={36} priority />
            <span>JuniorLabs</span>
          </Link>

          <nav className="jlpz-side-nav" aria-label="Student navigation">
            {navItems.map((item) => (
              <Link className={item[1] === 'Parent Zone' ? 'active' : ''} href={item[2]} key={item[1]} onClick={() => setMenuOpen(false)}>
                <span aria-hidden="true"><Icon name={item[0]} /></span>
                <b>{item[1]}</b>
              </Link>
            ))}
          </nav>

          <section className="jlpz-switch-card">
            <div className="jlpz-avatar large" aria-hidden="true">👦</div>
            <div><strong>Arjun Sharma</strong><span>Grade 5</span></div>
            <button type="button"><span aria-hidden="true">⇄</span>Switch Child</button>
          </section>
        </div>
      </aside>

      {menuOpen ? <button className="jlpz-overlay" type="button" aria-label="Close navigation" onClick={() => setMenuOpen(false)} /> : null}

      <section className="jlpz-content">
        <header className="jlpz-mobile-header">
          <button type="button" className="jlpz-menu" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><MenuIcon /></button>
          <Link className="jlpz-mobile-brand" href="/student-dashboard">
            <Image src="/assets/juniorlabs-jl-logo.png" alt="" width={32} height={28} />
            <span>JuniorLabs</span>
          </Link>
          <button className="jlpz-bell" type="button" aria-label="Notifications"><BellIcon /><span>3</span></button>
        </header>

        <div className="jlpz-main">
          <header className="jlpz-topbar">
            <div><h1>Parent Zone</h1><p>Monitor your children&apos;s learning journey and manage their experience.</p></div>
            <div className="jlpz-top-actions">
              <label className="jlpz-search"><span className="jlpz-sr">Search</span><input type="search" placeholder="Search anything..."/><SearchIcon /></label>
              <button className="jlpz-bell" type="button" aria-label="Notifications"><BellIcon /><span>3</span></button>
              <div className="jlpz-avatar" aria-label="Arjun profile">👦</div>
            </div>
          </header>

          <section className="jlpz-mobile-title"><h1>Parent Zone</h1><p>Track learning and manage child profiles.</p></section>

          <section className="jlpz-stats">
            <article><span className="blue"><SummaryIcon type="children"/></span><div><p>Total Children</p><strong>3</strong><small>Active learners</small></div></article>
            <article><span className="green"><SummaryIcon type="book"/></span><div><p>Lessons Completed<br/>This Week</p><strong>24</strong><small className="up">↑ 20% <i>vs last week</i></small></div></article>
            <article><span className="purple"><SummaryIcon type="time"/></span><div><p>Total Learning Hours</p><strong>8.6h</strong><small className="up">↑ 15% <i>vs last week</i></small></div></article>
            <article><span className="orange"><SummaryIcon type="award"/></span><div><p>Achievements Earned</p><strong>18</strong><a href="#achievements">View all achievements <ArrowIcon/></a></div></article>
          </section>

          <div className="jlpz-grid">
            <section className="jlpz-card jlpz-children">
              <header className="jlpz-section-head"><div><h2>Children Overview</h2><p>Track progress and manage each child&apos;s learning.</p></div><Link href="/settings">Add Child <span>＋</span></Link></header>
              <div className="jlpz-child-grid">
                {children.map((child) => (
                  <article className="jlpz-child" key={child.name}>
                    <div className="jlpz-child-head"><div className="jlpz-child-avatar">{child.avatar}</div><div><h3>{child.name}</h3><p>{child.grade}</p></div><span>Active</span></div>
                    <div className="jlpz-progress"><div><span>Overall Progress</span><strong>{child.progress}%</strong></div><i><b style={{ width: child.progress + '%' }}/></i></div>
                    <div className="jlpz-lessons"><span>Lessons Completed</span><strong>{child.lessons}</strong></div>
                    <div className="jlpz-child-actions"><button type="button">View Progress</button><button type="button" aria-label={'More options for ' + child.name}>•••</button></div>
                  </article>
                ))}
              </div>
              <button className="jlpz-center-btn" type="button">View All Children <ArrowIcon/></button>
            </section>

            <aside className="jlpz-card jlpz-activity">
              <header className="jlpz-section-head"><div><h2>Weekly Learning Activity</h2></div><button type="button">View all</button></header>
              <div className="jlpz-activity-list">
                {activities.map((item) => (
                  <article key={item[1] + item[5]}><div className="jlpz-activity-avatar">{item[0]}</div><div><strong>{item[1]}</strong><span>{item[2]}</span><small>{item[3]}</small></div><time><span>{item[4]}</span><small>{item[5]}</small></time></article>
                ))}
              </div>
              <button className="jlpz-full-btn" type="button">View All Activity <ArrowIcon/></button>
            </aside>

            <section className="jlpz-card jlpz-controls">
              <header className="jlpz-section-head"><div><h2>Parental Controls</h2><p>Manage your children&apos;s learning experience.</p></div></header>
              <div className="jlpz-control-list">
                <button type="button"><span>📖</span><div><strong>Content Preferences</strong><small>Choose subjects and topics</small></div><b>All Subjects</b><ArrowIcon/></button>
                <label><span>⏰</span><div><strong>Learning Reminders</strong><small>Encourage daily learning</small></div><b>{reminders ? 'On' : 'Off'}</b><input type="checkbox" checked={reminders} onChange={(e) => setReminders(e.target.checked)}/></label>
                <label><span>📝</span><div><strong>Weekly Progress Report</strong><small>Receive summary every week</small></div><b>{reports ? 'On' : 'Off'}</b><input type="checkbox" checked={reports} onChange={(e) => setReports(e.target.checked)}/></label>
                <button type="button"><span>◷</span><div><strong>Screen Time / Study Hours</strong><small>Set daily learning time limits</small></div><b>2h 00m / day</b><ArrowIcon/></button>
                <label><span>🔔</span><div><strong>App Notifications</strong><small>Manage app alerts and updates</small></div><b>{notifications ? 'On' : 'Off'}</b><input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)}/></label>
              </div>
              <button className="jlpz-full-btn" type="button">Manage All Controls <ArrowIcon/></button>
            </section>

            <section className="jlpz-card jlpz-performance">
              <header className="jlpz-section-head"><div><h2>Performance Snapshot</h2><p>Overview of children&apos;s learning performance.</p></div><select defaultValue="week"><option value="week">This Week</option><option value="month">This Month</option></select></header>
              <div className="jlpz-legend"><span><i className="blue"/>Lessons Completed</span><span><i className="purple"/>Learning Hours (h)</span></div>
              <div className="jlpz-chart">
                <article><div className="jlpz-bars"><span className="blue" style={{height:'72px'}}><b>18</b></span><span className="purple" style={{height:'44px'}}><b>3.4</b></span></div><div>👦 <small>Arjun</small></div></article>
                <article><div className="jlpz-bars"><span className="blue" style={{height:'48px'}}><b>12</b></span><span className="purple" style={{height:'34px'}}><b>2.6</b></span></div><div>👧 <small>Ananya</small></div></article>
                <article><div className="jlpz-bars"><span className="blue" style={{height:'24px'}}><b>6</b></span><span className="purple" style={{height:'16px'}}><b>1.2</b></span></div><div>🧒 <small>Vihaan</small></div></article>
              </div>
              <div className="jlpz-highlights"><article><span>📖</span><div><small>Top Subject</small><strong>Mathematics</strong></div></article><article><span>👦</span><div><small>Most Active</small><strong>Arjun Sharma</strong></div></article><article><span>🔥</span><div><small>Streak Leader</small><strong>12 days</strong><i>Arjun</i></div></article></div>
            </section>

           
          </div>

          <footer className="jlpz-footer"><span>© 2026 JuniorLabs. All rights reserved.</span><nav><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link><Link href="#support">Help</Link></nav></footer>
        </div>
      </section>
    </main>
  );
}

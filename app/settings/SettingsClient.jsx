'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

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

const settingsItems = [
  ['profile', 'Profile Settings'],
  ['notifications', 'Notifications'],
  ['password', 'Change Password'],
  ['disable', 'Disable Account'],
  ['children', 'Select Child / Add Account'],
  ['about', 'About JuniorLabs'],
];

const childProfiles = [
  {
    id: 'arjun',
    name: 'Arjun Sharma',
    grade: 'Grade 5',
    avatar: '👦',
    lessons: 120,
    progress: 75,
  },
  {
    id: 'anaya',
    name: 'Anaya Sharma',
    grade: 'Grade 3',
    avatar: '👧',
    lessons: 68,
    progress: 45,
  },
  {
    id: 'vihaan',
    name: 'Vihaan Sharma',
    grade: 'Grade 7',
    avatar: '🧒',
    lessons: 210,
    progress: 85,
  },
];

const addChildAvatars = ['👦', '👧', '🧒', '👩‍🦱', '👦🏻', '👧🏽', '🧒🏽', '👩🏻'];



function Icon({ name }) {
  const p = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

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
  if (name === 'notifications') return <svg viewBox="0 0 24 24" {...p}><path d="M6 9a6 6 0 0 1 12 0c0 7 2.5 7 2.5 7h-17S6 16 6 9Z"/><path d="M9.5 19a2.8 2.8 0 0 0 5 0"/></svg>;
  if (name === 'password') return <svg viewBox="0 0 24 24" {...p}><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/></svg>;
  if (name === 'disable') return <svg viewBox="0 0 24 24" {...p}><circle cx="9" cy="7" r="3"/><path d="M3 20c.7-4.3 2.7-6.5 6-6.5 1.3 0 2.4.3 3.3 1M15 17h6"/></svg>;
  if (name === 'children') return <svg viewBox="0 0 24 24" {...p}><circle cx="9" cy="7" r="3"/><path d="M3 20c.7-4.3 2.7-6.5 6-6.5s5.3 2.2 6 6.5M18 7v6M15 10h6"/></svg>;
  if (name === 'profile') return <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="7" r="3.2"/><path d="M5 20c.7-4.7 3-7 7-7s6.3 2.3 7 7"/></svg>;
  return <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.1"/></svg>;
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

function FieldIcon({ type }) {
  const p = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  if (type === 'mail') return <svg viewBox="0 0 24 24" {...p}><rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>;
  if (type === 'phone') return <svg viewBox="0 0 24 24" {...p}><path d="M7 3h3l1.4 4-2 1.6c1.2 2.5 3.1 4.4 5.6 5.6l1.6-2 4 1.4v3c0 1.1-.9 2-2 2C10.6 18.6 5.4 13.4 5.4 5c0-1.1.6-2 1.6-2Z"/></svg>;
  if (type === 'calendar') return <svg viewBox="0 0 24 24" {...p}><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 9h16"/></svg>;
  if (type === 'school') return <svg viewBox="0 0 24 24" {...p}><path d="M4 20V9l8-5 8 5v11M2 20h20"/><path d="M8 20v-6h8v6M9 10h.1M12 10h.1M15 10h.1"/></svg>;
  return <Icon name="profile" />;
}


function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 5 6v5c0 4.7 2.7 8 7 10 4.3-2 7-5.3 7-10V6l-7-3Z" />
      <path d="m9.5 12 1.7 1.7 3.6-4" />
    </svg>
  );
}

function DisableInfoIcon({ type }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  if (type === 'courses') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5Z" />
        <path d="M4 5.5v16M8 6h8" />
      </svg>
    );
  }

  if (type === 'progress') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M4 20h16" />
        <path d="M6 17v-5M10 17V7M14 17v-8M18 17V4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20c.7-4.3 2.7-6.5 6-6.5 1.5 0 2.8.4 3.8 1.3" />
      <path d="M18 13v7M14.5 16.5h7" />
    </svg>
  );
}


function ChildCardIcon({ type }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  if (type === 'book') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5Z" />
        <path d="M4 5.5v16M8 6h8" />
      </svg>
    );
  }

  if (type === 'settings') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
      </svg>
    );
  }

  if (type === 'edit') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M4 20h4l11-11-4-4L4 16v4Z" />
        <path d="m13.5 6.5 4 4" />
      </svg>
    );
  }

  if (type === 'progress') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M4 20h16" />
        <path d="M6 17v-5M10 17V7M14 17v-8M18 17V4" />
      </svg>
    );
  }

  if (type === 'trash') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13" />
        <path d="M10 11v5M14 11v5" />
      </svg>
    );
  }

  if (type === 'check') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16 9" />
      </svg>
    );
  }

  if (type === 'arrow') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="m9 5 7 7-7 7" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}


function UploadPhotoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 18H5.5a3.5 3.5 0 0 1-.5-7A6.5 6.5 0 0 1 17.5 9a4.5 4.5 0 0 1 1 8.9H17" />
      <path d="m8 12 4-4 4 4M12 8v11" />
    </svg>
  );
}

function CreateChildIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20c.7-4.3 2.7-6.5 6-6.5 1.5 0 2.8.4 3.8 1.3" />
      <path d="M18 13v7M14.5 16.5h7" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z" />
      <path d="m18 13 .8 2.2L21 16l-2.2.8L18 19l-.8-2.2L15 16l2.2-.8L18 13Z" />
    </svg>
  );
}

export default function SettingsClient() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [activeChild, setActiveChild] = useState('arjun');
  const [addChildMode, setAddChildMode] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(addChildAvatars[0]);
  const [uploadedPhoto, setUploadedPhoto] = useState('');
  const [childCreated, setChildCreated] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [disableReason, setDisableReason] = useState('');
  const [disableConfirmed, setDisableConfirmed] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('jls-scroll-page');
    document.body.classList.add('jls-scroll-page');

    return () => {
      document.documentElement.classList.remove('jls-scroll-page');
      document.body.classList.remove('jls-scroll-page');
    };
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  }

  function handleAddChildPhoto(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      window.alert('Please choose a JPG or PNG image.');
      event.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      window.alert('Image size must be 2MB or less.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setUploadedPhoto(String(reader.result || ''));
      setSelectedAvatar('');
    };

    reader.readAsDataURL(file);
  }

  function handleCreateChild(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const childName = String(form.get('childName') || '').trim();
    const childGrade = String(form.get('childGrade') || '').trim();

    if (!childName || !childGrade) return;

    setChildCreated(true);

    window.setTimeout(() => {
      setChildCreated(false);
      setAddChildMode(false);
      event.currentTarget.reset();
      setUploadedPhoto('');
      setSelectedAvatar(addChildAvatars[0]);
    }, 900);
  }


  return (
    <main className="jls-page">
      <aside className={sidebarOpen ? 'jls-sidebar is-open' : 'jls-sidebar'}>
        <div className="jls-sidebar-inner">
          <Link className="jls-brand" href="/student-dashboard">
            <Image src="/assets/juniorlabs-jl-logo.png" alt="" width={42} height={36} priority />
            <span>JuniorLabs</span>
          </Link>

          <nav className="jls-side-nav" aria-label="Student navigation">
            {sidebarItems.map((item) => (
              <Link
                className={item[1] === 'Settings' ? 'is-active' : ''}
                href={item[2]}
                key={item[1]}
                onClick={() => setSidebarOpen(false)}
              >
                <span aria-hidden="true"><Icon name={item[0]} /></span>
                <b>{item[1]}</b>
              </Link>
            ))}
          </nav>

          <section className="jls-child-card">
            <div className="jls-avatar large" aria-hidden="true">👦</div>
            <div><strong>Arjun Sharma</strong><span>Grade 5</span></div>
            <button
              type="button"
              onClick={() => {
                setActiveSection('children');
                setSidebarOpen(false);
              }}
            >
              <span aria-hidden="true">⇄</span>
              Switch Child
            </button>
          </section>
        </div>
      </aside>

      {sidebarOpen ? (
        <button className="jls-overlay" type="button" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />
      ) : null}

      <section className="jls-content">
        <header className="jls-mobile-header">
          <button type="button" className="jls-mobile-menu" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}>
            <MenuIcon />
          </button>

          <Link className="jls-mobile-brand" href="/student-dashboard">
            <Image src="/assets/juniorlabs-jl-logo.png" alt="" width={32} height={28} />
            <span>JuniorLabs</span>
          </Link>

          <button className="jls-bell" type="button" aria-label="Notifications">
            <BellIcon /><span>3</span>
          </button>
        </header>

        <div className="jls-main">
          <header className="jls-topbar">
            <div><h1>Settings</h1><p>Manage your account, preferences and app settings.</p></div>

            <div className="jls-top-actions">
              <label className="jls-search">
                <span className="jls-sr">Search settings</span>
                <input type="search" placeholder="Search anything..." />
                <SearchIcon />
              </label>

              <button className="jls-bell" type="button" aria-label="Notifications">
                <BellIcon /><span>3</span>
              </button>

              <div className="jls-avatar" aria-label="Arjun profile">👦</div>
            </div>
          </header>

          <section className="jls-mobile-title">
            <h1>Settings</h1>
            <p>Manage your account and preferences.</p>
          </section>

          <div className="jls-grid">
            <nav className="jls-settings-nav" aria-label="Settings sections">
              {settingsItems.map((item) => (
                <button
                  type="button"
                  className={activeSection === item[0] ? 'is-active' : ''}
                  key={item[0]}
                  onClick={() => setActiveSection(item[0])}
                >
                  <span aria-hidden="true"><Icon name={item[0]} /></span>
                  <b>{item[1]}</b>
                </button>
              ))}
            </nav>

            <section className="jls-panel">
              {activeSection === 'profile' ? (
                <form onSubmit={handleSubmit}>
                  <header className="jls-panel-heading">
                    <div><h2>Profile Settings</h2><p>Update your personal information.</p></div>
                    <button type="submit">✎ {saved ? 'Changes Saved' : 'Save Changes'}</button>
                  </header>

                  <section className="jls-profile">
                    <div className="jls-profile-avatar" aria-hidden="true">👦</div>
                    <div>
                      <h3>Arjun Sharma <span>Grade 5</span></h3>
                      <p><FieldIcon type="mail" />test@gmail.com</p>
                      <p><FieldIcon type="phone" />+91 98765 43210</p>
                    </div>
                  </section>

                  <div className="jls-divider" />

                  <div className="jls-form-grid">
                    <label><span>Full Name</span><div><input defaultValue="Arjun Sharma" required /><FieldIcon /></div></label>
                    <label><span>Email Address</span><div><input type="email" defaultValue="test@gmail.com" required /><FieldIcon type="mail" /></div></label>
                    <label><span>Mobile Number</span><div className="phone"><b>🇮🇳</b><input defaultValue="+91 98765 43210" required /><FieldIcon type="phone" /></div></label>
                    <label><span>Date of Birth</span><div><input defaultValue="12 May 2014" readOnly /><FieldIcon type="calendar" /></div></label>
                    <label><span>School</span><div><input defaultValue="JuniorLabs International School" /><FieldIcon type="school" /></div></label>
                    <label><span>Parent Name</span><div><input defaultValue="Rohit Sharma" /><FieldIcon /></div></label>
                  </div>

                  <button className="jls-mobile-save" type="submit">{saved ? 'Changes Saved' : 'Save Changes'}</button>
                </form>
              ) : null}

              {activeSection === 'notifications' ? (
                <section className="jls-simple">
                  <h2>Notifications</h2>
                  <p>Choose which learning and account updates you receive.</p>

                  {[
                    ['Lesson reminders', 'Get reminders before scheduled lessons.'],
                    ['Progress updates', 'Receive weekly progress summaries.'],
                    ['Achievement alerts', 'Celebrate badges and milestones instantly.'],
                    ['Parent updates', 'Send important account updates to the parent email.'],
                  ].map((item, index) => (
                    <label className="jls-toggle" key={item[0]}>
                      <div><strong>{item[0]}</strong><span>{item[1]}</span></div>
                      <input type="checkbox" defaultChecked={index !== 3} />
                    </label>
                  ))}
                </section>
              ) : null}

              {activeSection === 'password' ? (
                <form
                  className="jls-password-panel"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <header className="jls-password-heading">
                    <span className="jls-password-heading-icon" aria-hidden="true">
                      <LockIcon />
                    </span>

                    <div>
                      <h2>Change Password</h2>
                      <p>Update your password regularly for security.</p>
                    </div>
                  </header>

                  <div className="jls-password-fields">
                    <label className="jls-password-field">
                      <span>Current Password</span>
                      <div>
                        <input
                          type={showCurrentPassword ? 'text' : 'password'}
                          placeholder="Enter current password"
                          autoComplete="current-password"
                          required
                        />
                        <button
                          type="button"
                          aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
                          onClick={() => setShowCurrentPassword((value) => !value)}
                        >
                          <EyeIcon />
                        </button>
                      </div>
                    </label>

                    <label className="jls-password-field">
                      <span>New Password</span>
                      <div>
                        <input
                          type={showNewPassword ? 'text' : 'password'}
                          placeholder="Enter new password"
                          autoComplete="new-password"
                          minLength={8}
                          required
                        />
                        <button
                          type="button"
                          aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                          onClick={() => setShowNewPassword((value) => !value)}
                        >
                          <EyeIcon />
                        </button>
                      </div>
                    </label>

                    <div className="jls-password-strength">
                      <div>
                        <ShieldIcon />
                        <strong>Password strength:</strong>
                        <span>Enter a new password</span>
                      </div>

                      <div className="jls-strength-bars" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>

                    <label className="jls-password-field">
                      <span>Confirm New Password</span>
                      <div>
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm new password"
                          autoComplete="new-password"
                          minLength={8}
                          required
                        />
                        <button
                          type="button"
                          aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                          onClick={() => setShowConfirmPassword((value) => !value)}
                        >
                          <EyeIcon />
                        </button>
                      </div>
                    </label>
                  </div>

                  <button className="jls-update-password" type="submit">
                    Update Password
                  </button>

                  <aside className="jls-password-tip">
                    <span aria-hidden="true"><ShieldIcon /></span>
                    <div>
                      <strong>Password Safety Tip</strong>
                      <p>
                        Use a strong password with at least 8 characters including
                        uppercase, lowercase, numbers and symbols.
                      </p>
                    </div>
                  </aside>
                </form>
              ) : null}

              {activeSection === 'disable' ? (
                <form
                  className="jls-disable-panel"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <header>
                    <h2>Disable Account</h2>
                    <p>Need a break? You can temporarily disable your account.</p>
                    <p>
                      Your data will be safe and you can reactivate your account
                      anytime by logging in again.
                    </p>
                  </header>

                  <section className="jls-disable-effects">
                    <h3>What happens when you disable your account?</h3>

                    <article>
                      <span aria-hidden="true">
                        <DisableInfoIcon type="courses" />
                      </span>
                      <div>
                        <strong>Your courses and lessons will be paused.</strong>
                        <p>
                          You won&apos;t be able to access your courses while your
                          account is disabled.
                        </p>
                      </div>
                    </article>

                    <article>
                      <span aria-hidden="true">
                        <DisableInfoIcon type="progress" />
                      </span>
                      <div>
                        <strong>Your progress is saved.</strong>
                        <p>
                          All your achievements, scores and lesson progress will
                          be preserved.
                        </p>
                      </div>
                    </article>

                    <article>
                      <span aria-hidden="true">
                        <DisableInfoIcon type="children" />
                      </span>
                      <div>
                        <strong>Child accounts will also be paused.</strong>
                        <p>
                          Your children won&apos;t be able to access their accounts
                          until you reactivate.
                        </p>
                      </div>
                    </article>
                  </section>

                  <aside className="jls-disable-warning">
                    <span aria-hidden="true">!</span>
                    <div>
                      <strong>This is not permanent deletion.</strong>
                      <p>
                        Disabling your account is temporary. You can log in anytime
                        to reactivate and continue right where you left off.
                      </p>
                    </div>
                  </aside>

                  <div className="jls-disable-form">
                    <label>
                      <span>
                        Why are you disabling your account?
                        <small> (Optional)</small>
                      </span>

                      <select
                        value={disableReason}
                        onChange={(event) => setDisableReason(event.target.value)}
                      >
                        <option value="">Select a reason</option>
                        <option value="break">Taking a short break</option>
                        <option value="busy">Too busy right now</option>
                        <option value="technical">Technical issue</option>
                        <option value="other">Other reason</option>
                      </select>
                    </label>

                    <label className="jls-disable-confirm">
                      <input
                        type="checkbox"
                        checked={disableConfirmed}
                        onChange={(event) => setDisableConfirmed(event.target.checked)}
                      />
                      <span>
                        I understand that my account and child accounts will be
                        temporarily disabled, but my data will be saved.
                      </span>
                    </label>
                  </div>

                  <button
                    className="jls-disable-button"
                    type="submit"
                    disabled={!disableConfirmed}
                  >
                    <DisableInfoIcon type="children" />
                    Disable Account
                  </button>

                  <p className="jls-disable-support">
                    Facing issues? <a href="#contact">Contact Support</a> and
                    we&apos;ll be happy to help.
                  </p>
                </form>
              ) : null}

              {activeSection === 'children' ? (
                addChildMode ? (
                  <form className="jls-add-child-panel" onSubmit={handleCreateChild}>
                    <header>
                      <h2>Add New Child Account</h2>
                      <p>Create a learner profile for your child.</p>
                    </header>

                    <section className="jls-avatar-setup">
                      <h3>Upload Photo or Choose Avatar</h3>

                      <div className="jls-avatar-setup-grid">
                        <label className="jls-photo-upload">
                          <input
                            type="file"
                            accept="image/jpeg,image/png"
                            onChange={handleAddChildPhoto}
                          />

                          {uploadedPhoto ? (
                            <img src={uploadedPhoto} alt="Selected child profile preview" />
                          ) : (
                            <>
                              <span aria-hidden="true"><UploadPhotoIcon /></span>
                              <strong>Upload Photo</strong>
                              <small>JPG, PNG up to 2MB</small>
                            </>
                          )}
                        </label>

                        <div className="jls-avatar-picker">
                          <p>Or choose an avatar</p>

                          <div>
                            {addChildAvatars.map((avatar) => (
                              <button
                                type="button"
                                className={!uploadedPhoto && selectedAvatar === avatar ? 'is-selected' : ''}
                                key={avatar}
                                aria-label={'Choose avatar ' + avatar}
                                onClick={() => {
                                  setSelectedAvatar(avatar);
                                  setUploadedPhoto('');
                                }}
                              >
                                <span aria-hidden="true">{avatar}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="jls-add-child-fields">
                      <label>
                        <span>Child Name</span>
                        <div>
                          <FieldIcon />
                          <input
                            type="text"
                            name="childName"
                            placeholder="Enter child's full name"
                            autoComplete="name"
                            required
                          />
                        </div>
                      </label>

                      <label>
                        <span>Class / Grade</span>
                        <div>
                          <FieldIcon type="school" />
                          <select name="childGrade" required defaultValue="">
                            <option value="" disabled>Select class or grade</option>
                            <option value="Grade 3">Grade 3</option>
                            <option value="Grade 4">Grade 4</option>
                            <option value="Grade 5">Grade 5</option>
                            <option value="Grade 6">Grade 6</option>
                            <option value="Grade 7">Grade 7</option>
                            <option value="Grade 8">Grade 8</option>
                            <option value="Grade 9">Grade 9</option>
                            <option value="Grade 10">Grade 10</option>
                          </select>
                        </div>
                      </label>

                      <label>
                        <span>Date of Birth</span>
                        <div>
                          <FieldIcon type="calendar" />
                          <input type="date" name="dateOfBirth" required />
                        </div>
                      </label>

                      <label>
                        <span>School Name</span>
                        <div>
                          <FieldIcon type="school" />
                          <input type="text" name="schoolName" placeholder="Enter school name" />
                        </div>
                      </label>

                      <label className="jls-nickname-field">
                        <span>Nickname <small>(optional)</small></span>
                        <div>
                          <span className="jls-smile-icon" aria-hidden="true">☺</span>
                          <input type="text" name="nickname" placeholder="Enter a nickname" />
                        </div>
                        <small>This will be used to personalize their experience.</small>
                      </label>
                    </section>

                    <aside className="jls-edit-later-note">
                      <span aria-hidden="true"><SparkleIcon /></span>
                      <p>You can always edit these details later.</p>
                    </aside>

                    <div className="jls-add-child-actions">
                      <button
                        type="button"
                        className="jls-add-child-cancel"
                        onClick={() => {
                          setAddChildMode(false);
                          setUploadedPhoto('');
                          setSelectedAvatar(addChildAvatars[0]);
                        }}
                      >
                        Cancel
                      </button>

                      <button className="jls-add-child-submit" type="submit">
                        <CreateChildIcon />
                        {childCreated ? 'Account Created' : 'Create Account'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <section className="jls-children-panel">
                    <header>
                      <h2>Select Child / Add Account</h2>
                      <p>Switch between your child profiles or add a new learner account.</p>
                    </header>

                    <section className="jls-child-profiles">
                      <h3>Your Child Profiles</h3>

                      <div className="jls-child-profile-grid">
                        {childProfiles.map((child) => {
                          const isActive = activeChild === child.id;

                          return (
                            <article
                              className={isActive ? 'jls-child-profile-card is-active' : 'jls-child-profile-card'}
                              key={child.id}
                            >
                              {isActive ? (
                                <span className="jls-current-badge">
                                  <i />
                                  Currently Active
                                </span>
                              ) : null}

                              <div className="jls-child-card-head">
                                <div className="jls-child-profile-avatar" aria-hidden="true">
                                  {child.avatar}
                                </div>

                                <div>
                                  <h4>{child.name}</h4>
                                  <p>{child.grade}</p>
                                </div>
                              </div>

                              <div className="jls-child-lessons">
                                <ChildCardIcon type="book" />
                                <span>{child.lessons} Lessons Completed</span>
                              </div>

                              <div className="jls-child-progress">
                                <span>
                                  <i style={{ width: child.progress + '%' }} />
                                </span>
                                <strong>{child.progress}%</strong>
                              </div>

                              <div className="jls-child-card-actions">
                                <button
                                  type="button"
                                  className={isActive ? 'jls-child-primary is-active' : 'jls-child-primary'}
                                  onClick={() => setActiveChild(child.id)}
                                >
                                  {isActive ? (
                                    <>
                                      <ChildCardIcon type="check" />
                                      Active
                                    </>
                                  ) : (
                                    'Switch To This Child'
                                  )}
                                </button>

                                <button type="button" className="jls-child-manage">
                                  <ChildCardIcon type="settings" />
                                  Manage
                                </button>
                              </div>
                            </article>
                          );
                        })}

                        <article className="jls-add-child-card">
                          <div className="jls-add-child-top">
                            <span aria-hidden="true"><ChildCardIcon type="plus" /></span>
                            <div>
                              <h4>Add New Child</h4>
                              <p>Create another learner profile.</p>
                            </div>
                          </div>

                          <button type="button" onClick={() => setAddChildMode(true)}>
                            Add Account
                          </button>
                        </article>
                      </div>
                    </section>

                    <section className="jls-manage-children">
                      <header>
                        <h3>Manage Child Accounts</h3>
                        <p>Manage your child profiles and their learning data.</p>
                      </header>

                      <div>
                        <button type="button">
                          <span className="blue" aria-hidden="true"><ChildCardIcon type="edit" /></span>
                          <div>
                            <strong>Edit child details</strong>
                            <small>Update name, grade, school and other information.</small>
                          </div>
                          <i aria-hidden="true"><ChildCardIcon type="arrow" /></i>
                        </button>

                        <button type="button">
                          <span className="purple" aria-hidden="true"><ChildCardIcon type="progress" /></span>
                          <div>
                            <strong>View learning progress</strong>
                            <small>Review detailed progress and performance reports.</small>
                          </div>
                          <i aria-hidden="true"><ChildCardIcon type="arrow" /></i>
                        </button>

                        <button type="button">
                          <span className="red" aria-hidden="true"><ChildCardIcon type="trash" /></span>
                          <div>
                            <strong>Remove profile</strong>
                            <small>Remove a child profile and associated data.</small>
                          </div>
                          <i aria-hidden="true"><ChildCardIcon type="arrow" /></i>
                        </button>
                      </div>
                    </section>
                  </section>
                )
              ) : null}

              {activeSection === 'about' ? (
                <section className="jls-simple">
                  <h2>About JuniorLabs</h2>
                  <p>JuniorLabs helps children build future-ready skills through safe and interactive learning.</p>
                  <dl className="jls-about">
                    <div><dt>App Version</dt><dd>2.1.0</dd></div>
                    <div><dt>Last Updated</dt><dd>July 2026</dd></div>
                  </dl>
                </section>
              ) : null}
            </section>

            <aside className="jls-help-column">
              <section className="jls-help">
                <header><span>🎧</span><div><h2>Need Help?</h2><p>We&apos;re here to help you 24/7.</p></div></header>
                <Link href="#support"><span className="blue">?</span><div><strong>Help Center</strong><small>Browse articles</small></div></Link>
                <Link href="#contact"><span className="purple">🎧</span><div><strong>Contact Us</strong><small>Get in touch</small></div></Link>
              </section>

              {activeSection === 'disable' ? (
                <section className="jls-about-card">
                

                  <strong>Version 2.1.0</strong>
                  <p>You&apos;re using the latest version.</p>

                </section>
              ) : activeSection === 'password' ? (
                <section className="jls-password-version">
                  <div>
                    <span>App Version</span>
                    <small aria-hidden="true">ⓘ</small>
                  </div>
                  <strong>2.1.0</strong>
                  <p>© 2026 JuniorLabs. All rights reserved.</p>
                </section>
              ) : (
                <section className="jls-version">
                  <strong>App Version 2.1.0</strong>
                  <p>You&apos;re using the latest version.</p>
                </section>
              )}
            </aside>          
          </div>

          <footer className="jls-footer">
            <span>© 2026 JuniorLabs. All rights reserved.</span>
            <nav><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link><Link href="#support">Help</Link></nav>
          </footer>
        </div>
      </section>
    </main>
  );
}

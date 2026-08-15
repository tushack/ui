'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const childProfiles = [
  {
    id: 'arjun',
    name: 'Arjun Sharma',
    firstName: 'Arjun',
    className: 'Class 5',
    dateOfBirth: '10 May 2014',
    progress: 72,
    avatar: '/assets/child-arjun.png',
    avatarAlt: 'Arjun Sharma child profile',
  },
  {
    id: 'ananya',
    name: 'Ananya Sharma',
    firstName: 'Ananya',
    className: 'Class 3',
    dateOfBirth: '12 Aug 2016',
    progress: 58,
    avatar: '/assets/child-ananya.png',
    avatarAlt: 'Ananya Sharma child profile',
  },
  {
    id: 'vivaan',
    name: 'Vivaan Sharma',
    firstName: 'Vivaan',
    className: 'Class 1',
    dateOfBirth: '25 Jan 2018',
    progress: 35,
    avatar: '/assets/child-vivaan.png',
    avatarAlt: 'Vivaan Sharma child profile',
  },
];

function GradeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 8.5 9-4 9 4-9 4-9-4Z" />
      <path d="M6 10.5V16c3.3 2.4 8.7 2.4 12 0v-5.5" />
      <path d="M21 9v6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M4 9h16" />
      <path d="M8 13h2M12 13h2M16 13h.1M8 16h2M12 16h2" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export default function SelectChildClient() {
  const router = useRouter();
  const [selectedChild, setSelectedChild] = useState('');

  useEffect(() => {
    document.documentElement.classList.add('jlsc-scroll-page');
    document.body.classList.add('jlsc-scroll-page');

    return () => {
      document.documentElement.classList.remove('jlsc-scroll-page');
      document.body.classList.remove('jlsc-scroll-page');
    };
  }, []);

  function continueAsChild(child) {
    setSelectedChild(child.id);

    try {
      window.localStorage.setItem(
        'juniorlabs_active_child',
        JSON.stringify({
          id: child.id,
          name: child.name,
          className: child.className,
          avatar: child.avatar,
        })
      );
    } catch (error) {
      console.warn('Could not save selected child.', error);
    }

    window.setTimeout(() => {
      router.push('/student-dashboard');
    }, 220);
  }

  return (
    <main className="jlsc-page">
      <div className="jlsc-background-overlay" aria-hidden="true" />

      <section className="jlsc-shell" aria-labelledby="select-child-title">
        <header className="jlsc-header">
          <h1 id="select-child-title">Welcome! Select Child Account</h1>
          <p>Choose a child account to continue their learning journey. ✨</p>
        </header>

        <section className="jlsc-grid" aria-label="Available child accounts">
          {childProfiles.map((child) => (
            <article className="jlsc-child-card" key={child.id}>
              <div className="jlsc-child-top">
                <div className="jlsc-avatar-wrap">
                  <Image
                    src={child.avatar}
                    alt={child.avatarAlt}
                    width={150}
                    height={150}
                    priority={child.id === 'arjun'}
                  />
                </div>

                <div className="jlsc-child-info">
                  <div className="jlsc-name-row">
                    <h2>{child.name}</h2>
                    <span>Active</span>
                  </div>

                  <p>
                    <GradeIcon />
                    <span>{child.className}</span>
                  </p>

                  <p>
                    <CalendarIcon />
                    <span>{child.dateOfBirth}</span>
                  </p>
                </div>
              </div>

              <div className="jlsc-divider" />

              <section className="jlsc-progress" aria-label={child.name + ' learning progress'}>
                <div>
                  <span>Learning Progress</span>
                  <strong>{child.progress}%</strong>
                </div>

                <div
                  className="jlsc-progress-track"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={child.progress}
                  aria-label={child.name + ' progress'}
                >
                  <i style={{ width: child.progress + '%' }} />
                </div>
              </section>

              <button
                className="jlsc-continue"
                type="button"
                disabled={selectedChild !== ''}
                onClick={() => continueAsChild(child)}
              >
                <span>
                  {selectedChild === child.id
                    ? 'Opening Account...'
                    : 'Continue as ' + child.firstName}
                </span>
                <ArrowIcon />
              </button>
            </article>
          ))}

          <article className="jlsc-add-card">
            <div className="jlsc-add-icon" aria-hidden="true">
              <PlusIcon />
            </div>

            <h2>Add New Child</h2>
            <p>You can add up to 4 child accounts.</p>

            <button
              type="button"
              onClick={() => router.push('/settings')}
            >
              <PlusIcon />
              <span>Add New Child</span>
            </button>
          </article>
        </section>
      </section>
    </main>
  );
}

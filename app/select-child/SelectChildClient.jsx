'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const children = [
  {
    id: 'arjun',
    name: 'Arjun Sharma',
    firstName: 'Arjun',
    grade: 'Class 5',
    dateOfBirth: '10 May 2014',
    progress: 72,
    avatar: '/assets/select-child-arjun.png',
  },
  {
    id: 'ananya',
    name: 'Ananya Sharma',
    firstName: 'Ananya',
    grade: 'Class 3',
    dateOfBirth: '12 Aug 2016',
    progress: 58,
    avatar: '/assets/select-child-ananya.png',
  },
  {
    id: 'vivaan',
    name: 'Vivaan Sharma',
    firstName: 'Vivaan',
    grade: 'Class 1',
    dateOfBirth: '25 Jan 2018',
    progress: 35,
    avatar: '/assets/select-child-vivaan.png',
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

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 5.5 6v5.8c0 4.7 2.8 7.9 6.5 9.2 3.7-1.3 6.5-4.5 6.5-9.2V6L12 3Z" />
      <path d="m9.5 11.8 1.6 1.6 3.6-3.8" />
    </svg>
  );
}

export default function SelectChildClient() {
  const router = useRouter();
  const [openingChild, setOpeningChild] = useState('');

  useEffect(() => {
    document.documentElement.classList.add('jlcs-reference-page');
    document.body.classList.add('jlcs-reference-page');

    return () => {
      document.documentElement.classList.remove('jlcs-reference-page');
      document.body.classList.remove('jlcs-reference-page');
    };
  }, []);

  function continueAsChild(child) {
    if (openingChild) return;

    setOpeningChild(child.id);

    try {
      window.localStorage.setItem(
        'juniorlabs_active_child',
        JSON.stringify({
          id: child.id,
          name: child.name,
          grade: child.grade,
          avatar: child.avatar,
        })
      );
    } catch (error) {
      console.warn('Selected child could not be stored.', error);
    }

    window.setTimeout(() => {
      router.push('/student-dashboard');
    }, 220);
  }

  return (
    <main className="jlcs-page">
      <section className="jlcs-content" aria-labelledby="select-child-title">
        <header className="jlcs-header">
<h1 id="select-child-title">Welcome! Select Child Account</h1>
          <p>Choose a child profile to continue their learning journey.</p>
          <i aria-hidden="true" />
        </header>

        <section className="jlcs-grid" aria-label="Child profiles">
          {children.map((child) => (
            <article className="jlcs-card" key={child.id}>
              <div className="jlcs-avatar">
                <Image
                  src={child.avatar}
                  alt={child.name + ' profile'}
                  width={170}
                  height={170}
                  priority={child.id === 'arjun'}
                />
              </div>

              <h2>{child.name}</h2>

              <div className="jlcs-meta">
                <p>
                  <GradeIcon />
                  <span>{child.grade}</span>
                </p>
                <p>
                  <CalendarIcon />
                  <span>{child.dateOfBirth}</span>
                </p>
              </div>

              <div className="jlcs-divider" />

              <div className="jlcs-progress-title">
                <span>Learning Progress</span>
                <strong>{child.progress}%</strong>
              </div>

              <div
                className="jlcs-progress-track"
                role="progressbar"
                aria-label={child.name + ' learning progress'}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={child.progress}
              >
                <i style={{ width: child.progress + '%' }} />
              </div>

              <button
                type="button"
                disabled={Boolean(openingChild)}
                onClick={() => continueAsChild(child)}
              >
                <span>
                  {openingChild === child.id
                    ? 'Opening Account...'
                    : 'Continue as ' + child.firstName}
                </span>
                <ArrowIcon />
              </button>
            </article>
          ))}

          <article className="jlcs-add-card">
            <div className="jlcs-add-circle" aria-hidden="true">
              <PlusIcon />
            </div>

            <h2>Add New Child</h2>
            <p>
              You can add up to
              <br />
              4 child accounts.
            </p>

            <button type="button" onClick={() => router.push('/add-child')}>
              <PlusIcon />
              <span>Add Child</span>
            </button>
          </article>
        </section>

        <aside className="jlcs-security-note">
          <span className="jlcs-shield" aria-hidden="true">
            <ShieldIcon />
          </span>

          <div>
            <strong>Secure &amp; Personalized Learning</strong>
            <p>
              Each child gets a personalized experience and separate progress tracking.
            </p>
          </div>

          <Image
            className="jlcs-backpack"
            src="/assets/select-child-backpack.png"
            alt=""
            width={138}
            height={108}
          />
        </aside>
      </section>
    </main>
  );
}

'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';

const certificates = [
  {
    id: 1,
    title: 'Logical Thinking',
    date: '20 May 2025',
    status: 'completed',
    theme: 'green',
    badge: 'LT',
  },
  {
    id: 2,
    title: 'Python Coding',
    date: '10 Apr 2025',
    status: 'completed',
    theme: 'blue',
    badge: 'PY',
  },
  {
    id: 3,
    title: 'Math Wizard',
    date: '05 Mar 2025',
    status: 'completed',
    theme: 'purple',
    badge: 'MW',
  },
  {
    id: 4,
    title: 'Science Explorers',
    date: '12 Feb 2025',
    status: 'completed',
    theme: 'orange',
    badge: 'SE',
  },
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
      return (
        <svg {...p}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
      );

    case 'bell':
      return (
        <svg {...p}>
          <path d="M6 9a6 6 0 0 1 12 0c0 6 2.4 7 2.4 7H3.6S6 15 6 9Z" />
          <path d="M9.5 19a2.8 2.8 0 0 0 5 0" />
        </svg>
      );

    case 'calendar':
      return (
        <svg {...p}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 9h16" />
        </svg>
      );

    case 'eye':
      return (
        <svg {...p}>
          <path d="M2.5 12s3.5-5.5 9.5-5.5S21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );

    case 'menu':
      return (
        <svg {...p}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );

    case 'close':
      return (
        <svg {...p}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );

    case 'certificate':
      return (
        <svg {...p}>
          <rect x="4" y="4" width="16" height="13" rx="2" />
          <path d="M8 8h8M8 11h5" />
          <path d="m14 17 1.5 4 1.8-2 2.4.4-1.8-4.2" />
        </svg>
      );

    default:
      return null;
  }
}

function CertificateArtwork({ item, large = false }) {
  return (
    <div
      className={
        'jlcert-artwork ' +
        item.theme +
        (large ? ' is-large' : '')
      }
      aria-label={item.title + ' certificate preview'}
      role="img"
    >
      <span className="jlcert-corner top-left" />
      <span className="jlcert-corner bottom-right" />

      <div className="jlcert-certificate-medal">
        <span>{item.badge}</span>
      </div>

      <strong>CERTIFICATE</strong>
      <small>OF COMPLETION</small>
      <em>Proudly Presented to</em>
      <b>Arjun Sharma</b>
      <p>For successfully completing</p>
      <h3>{item.title}</h3>

      <div className="jlcert-mini-brand">
        <span>JL</span>
        <b>JuniorLabs</b>
      </div>
    </div>
  );
}

export default function CertificatesClient() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    document.documentElement.classList.add('jlcert-scroll-root');
    document.body.classList.add('jlcert-scroll-root');

    return () => {
      document.documentElement.classList.remove('jlcert-scroll-root');
      document.body.classList.remove('jlcert-scroll-root');
    };
  }, []);

  const visibleCertificates = useMemo(() => {
    if (filter === 'all') return certificates;
    return certificates.filter((item) => item.status === filter);
  }, [filter]);

  return (
    <main className="jlcert-page">
      <StudentSidebar
        prefix="jlcert"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        openClass="is-open"
        activeClass="is-active"
        navClass="jlcert-side-nav"
        childClass="jlcert-child-card"
        avatarClass="jlcert-sidebar-avatar"
      />

      {sidebarOpen ? (
        <button
          className="jlcert-overlay"
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <section className="jlcert-content">
        <header className="jlcert-topbar">
          <div className="jlcert-mobile-brand">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setSidebarOpen(true)}
            >
              <Icon name="menu" size={22} />
            </button>

            <Link href="/student-dashboard">
              <span>JL</span>
              <b>JuniorLabs</b>
            </Link>
          </div>

          <label className="jlcert-search">
            <Icon name="search" size={18} />
            <input
              type="search"
              aria-label="Search courses"
              placeholder="Search courses..."
            />
            <Icon name="search" size={20} />
          </label>

          <div className="jlcert-actions">
            <button
              className="jlcert-notification"
              type="button"
              aria-label="Notifications"
            >
              <Icon name="bell" size={21} />
              <span>3</span>
            </button>

            <button
              className="jlcert-profile"
              type="button"
              aria-label="Student profile"
            >
              <span>AS</span>
            </button>
          </div>
        </header>

        <div className="jlcert-workspace">
          <header className="jlcert-heading">
            <h1>Certificates</h1>
            <p>View and download the certificates you have earned.</p>
          </header>

          <nav className="jlcert-tabs" aria-label="Certificate filters">
            <button
              type="button"
              className={filter === 'all' ? 'is-active' : ''}
              onClick={() => setFilter('all')}
            >
              All Certificates
            </button>

            <button
              type="button"
              className={filter === 'completed' ? 'is-active' : ''}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>

            <button
              type="button"
              className={filter === 'in-progress' ? 'is-active' : ''}
              onClick={() => setFilter('in-progress')}
            >
              In Progress
            </button>
          </nav>

          {visibleCertificates.length ? (
            <section
              className="jlcert-list"
              aria-label="Earned certificates"
            >
              {visibleCertificates.map((item) => (
                <article className="jlcert-card" key={item.id}>
                  <CertificateArtwork item={item} />

                  <div className="jlcert-card-copy">
                    <h2>{item.title}</h2>

                    <span className="jlcert-status">
                      Completed
                    </span>

                    <p>
                      <Icon name="calendar" size={17} />
                      <span>Completed on {item.date}</span>
                    </p>
                  </div>

                  <div className="jlcert-card-action">
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(item)}
                    >
                      <Icon name="eye" size={19} />
                      <span>Review Certificate</span>
                    </button>
                  </div>
                </article>
              ))}
            </section>
          ) : (
            <section className="jlcert-empty">
              <span>
                <Icon name="certificate" size={30} />
              </span>
              <h2>No certificates in progress</h2>
              <p>
                Certificates will appear here when an eligible course is in progress.
              </p>
            </section>
          )}
        </div>
      </section>

      {selectedCertificate ? (
        <div
          className="jlcert-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) {
              setSelectedCertificate(null);
            }
          }}
        >
          <section
            className="jlcert-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="jlcert-modal-title"
          >
            <header>
              <div>
                <h2 id="jlcert-modal-title">
                  {selectedCertificate.title} Certificate
                </h2>
                <p>Completed on {selectedCertificate.date}</p>
              </div>

              <button
                type="button"
                aria-label="Close certificate"
                onClick={() => setSelectedCertificate(null)}
              >
                <Icon name="close" size={20} />
              </button>
            </header>

            <CertificateArtwork
              item={selectedCertificate}
              large
            />
          </section>
        </div>
      ) : null}
    </main>
  );
}

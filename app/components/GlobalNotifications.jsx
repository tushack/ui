'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './GlobalNotifications.module.css';

const initialNotifications = [
  {
    id: 1,
    type: 'lesson',
    title: 'Lesson Reminder',
    message: 'Math: Fractions is due tomorrow.',
    time: '10m ago',
    read: false,
  },
  {
    id: 2,
    type: 'game',
    title: 'New Game Unlocked',
    message: 'Awesome! You unlocked “Space Explorer”.',
    time: '25m ago',
    read: false,
  },
  {
    id: 3,
    type: 'achievement',
    title: 'Achievement Earned',
    message: 'You earned the “Problem Solver” badge.',
    time: '1h ago',
    read: false,
  },
  {
    id: 4,
    type: 'parent',
    title: 'Parent Update',
    message: 'Your parent updated your weekly goal.',
    time: '2h ago',
    read: true,
  },
  {
    id: 5,
    type: 'billing',
    title: 'Billing Reminder',
    message: 'Your plan renews on May 25, 2026.',
    time: '4h ago',
    read: true,
  },
  {
    id: 6,
    type: 'course',
    title: 'New Course Added',
    message: 'A new course “Algebra Basics” is now available.',
    time: '1d ago',
    read: true,
  },
  {
    id: 7,
    type: 'practice',
    title: 'Practice Streak',
    message: 'Keep it up! You’re on a 7-day practice streak.',
    time: '1d ago',
    read: true,
  },
  {
    id: 8,
    type: 'certificate',
    title: 'Certificate Earned',
    message: 'You earned a certificate in Multiplication Mastery.',
    time: '2d ago',
    read: true,
  },
];

function NotificationIcon({ type }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  if (type === 'lesson') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 9h16M8 13h3M8 16h6" />
      </svg>
    );
  }

  if (type === 'game') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M8 8h8c3.5 0 5.8 2.7 5 6.1l-.7 3c-.5 2.1-3.2 2.7-4.5 1l-1.5-2h-4.6l-1.5 2c-1.3 1.7-4 .9-4.5-1l-.7-3C2.2 10.7 4.5 8 8 8Z" />
        <path d="M7 12v4M5 14h4M16.5 13h.1M19 15h.1" />
      </svg>
    );
  }

  if (type === 'achievement') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
        <path d="M8 6H4v1a5 5 0 0 0 5 5M16 6h4v1a5 5 0 0 1-5 5" />
        <path d="M12 12v5M8 21h8M9 17h6v4H9z" />
      </svg>
    );
  }

  if (type === 'parent') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M2.5 20c.6-4.2 2.6-6.3 5.5-6.3s4.9 2.1 5.5 6.3M13.5 15.2c.8-.8 1.9-1.2 3.3-1.2 2.5 0 4.1 1.8 4.7 5.5" />
      </svg>
    );
  }

  if (type === 'billing') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <rect x="3.5" y="6" width="17" height="13" rx="2" />
        <path d="M3.5 10h17M7 15h4" />
      </svg>
    );
  }

  if (type === 'course') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5Z" />
        <path d="M4 5.5v16M8 6h8" />
      </svg>
    );
  }

  if (type === 'practice') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M4 20h16" />
        <path d="M6 17v-5M10 17V7M14 17v-8M18 17V4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      <rect x="4" y="4" width="16" height="14" rx="2" />
      <path d="M8 9h8M8 13h5" />
      <path d="m15.5 17 1.5 4 1.5-2 2 .5-1.5-4" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

function updateExternalBadges(unreadCount) {
  const buttons = document.querySelectorAll(
    'button[aria-label="Notifications"], [role="button"][aria-label="Notifications"]'
  );

  buttons.forEach((button) => {
    const badge = button.querySelector(':scope > span:last-child');

    if (!badge) return;

    if (unreadCount > 0) {
      badge.textContent = String(unreadCount);
      badge.style.display = '';
    } else {
      badge.textContent = '0';
      badge.style.display = 'none';
    }
  });
}

export default function GlobalNotifications() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [anchor, setAnchor] = useState({ top: 88, right: 22 });
  const panelRef = useRef(null);

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.read).length,
    [notifications]
  );

  const filteredNotifications = useMemo(() => {
    const source =
      filter === 'unread'
        ? notifications.filter((notification) => !notification.read)
        : notifications;

    return expanded ? source : source.slice(0, 7);
  }, [expanded, filter, notifications]);

  useEffect(() => {
    updateExternalBadges(unreadCount);
  }, [unreadCount]);

  useEffect(() => {
    function handleDocumentClick(event) {
      const trigger = event.target.closest(
        'button[aria-label="Notifications"], [role="button"][aria-label="Notifications"]'
      );

      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();

      setAnchor({
        top: Math.min(rect.bottom + 12, window.innerHeight - 120),
        right: Math.max(12, window.innerWidth - rect.right),
      });

      setOpen((value) => !value);
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    function handleViewportChange() {
      if (window.innerWidth > 760) {
        setOpen(false);
      }
    }

    document.addEventListener('click', handleDocumentClick, true);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleViewportChange);

    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleViewportChange);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    if (window.innerWidth <= 760) {
      document.body.style.overflow = 'hidden';
    }

    window.setTimeout(() => {
      panelRef.current?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function markAllAsRead() {
    setNotifications((items) =>
      items.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  }

  function markOneAsRead(id) {
    setNotifications((items) =>
      items.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  }

  if (!open) return null;

  return (
    <div className={styles.layer}>
      <button
        className={styles.backdrop}
        type="button"
        aria-label="Close notifications"
        onClick={() => setOpen(false)}
      />

      <section
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="global-notifications-title"
        tabIndex={-1}
        style={{
          '--global-notification-top': anchor.top + 'px',
          '--global-notification-right': anchor.right + 'px',
        }}
      >
        <header className={styles.header}>
          <div>
            <h2 id="global-notifications-title">Notifications</h2>
            {unreadCount > 0 ? (
              <span>{unreadCount} unread</span>
            ) : (
              <span>All caught up</span>
            )}
          </div>

          <div className={styles.headerActions}>
            <button
              className={styles.markAll}
              type="button"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              Mark all as read
            </button>

            <label className={styles.filter}>
              <span className={styles.visuallyHidden}>Filter notifications</span>
              <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                <option value="all">All</option>
                <option value="unread">Unread</option>
              </select>
            </label>

            <button
              className={styles.close}
              type="button"
              aria-label="Close notifications"
              onClick={() => setOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>
        </header>

        <div className={styles.list} aria-live="polite">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <button
                className={
                  notification.read
                    ? styles.notification
                    : styles.notification + ' ' + styles.unread
                }
                type="button"
                key={notification.id}
                onClick={() => markOneAsRead(notification.id)}
              >
                <span
                  className={
                    styles.iconBox + ' ' + styles[notification.type]
                  }
                  aria-hidden="true"
                >
                  <NotificationIcon type={notification.type} />
                </span>

                <span className={styles.content}>
                  <span className={styles.notificationTop}>
                    <strong>{notification.title}</strong>
                    <small>{notification.time}</small>
                  </span>

                  <span className={styles.message}>{notification.message}</span>
                </span>

                {!notification.read ? (
                  <span className={styles.unreadDot} aria-label="Unread notification" />
                ) : null}
              </button>
            ))
          ) : (
            <div className={styles.empty}>
              <span aria-hidden="true">✓</span>
              <strong>No unread notifications</strong>
              <p>You are all caught up.</p>
            </div>
          )}
        </div>

        <footer className={styles.footer}>
          <button type="button" onClick={() => setExpanded((value) => !value)}>
            {expanded ? 'Show Recent Notifications' : 'View All Notifications'}
            <ChevronIcon />
          </button>
        </footer>
      </section>
    </div>
  );
}

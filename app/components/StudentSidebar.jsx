'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export const STUDENT_NAV_ITEMS = [
  ['dashboard', 'Dashboard', '/student-dashboard'],
  ['courses', 'My Courses', '/my-courses'],
  ['games', 'Practice', '/games'],
  ['progress', 'Progress', '#progress'],
  ['certificates', 'Certificates', '/certificates'],
  ['parent', 'Parent Zone', '/parent-zone'],
  ['billing', 'Billing & Plans', '/billing-plans'],
  ['settings', 'Settings', '/settings'],
  ['support', 'Help & Support', '#support'],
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

    case 'progress':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
          <path d="M4 20h16" />
          <path d="M6 17v-5M10 17V7M14 17v-8M18 17V4" />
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
          <path d="M3.5 10h17M7 15h4M8 6V4h8v2" />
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

function isItemActive(pathname, href) {
  if (href === '/student-dashboard') {
    return pathname === '/student-dashboard';
  }

  if (href === '/my-courses') {
    return pathname === '/my-courses' || pathname.startsWith('/my-courses/');
  }

  if (href === '/games') {
    return pathname === '/games' || pathname.startsWith('/games/');
  }

  if (href === '/parent-zone') {
    return pathname === '/parent-zone' || pathname.startsWith('/parent-zone/');
  }

  if (href === '/settings') {
    return pathname === '/settings' || pathname.startsWith('/settings/');
  }

  return false;
}

export default function StudentSidebar({
  prefix,
  open = false,
  onClose,
  openClass = 'is-open',
  activeClass = 'is-active',
  navClass,
  childClass,
  avatarClass,
  onSwitchChild,
}) {
  const pathname = usePathname();
  const router = useRouter();

  const sidebarClassName = [
    prefix + '-sidebar',
    open ? openClass : '',
  ]
    .filter(Boolean)
    .join(' ');

  const resolvedNavClass = navClass || prefix + '-side-nav';
  const resolvedChildClass = childClass || prefix + '-child-card';
  const resolvedAvatarClass = avatarClass || prefix + '-avatar large';

  function closeSidebar() {
    if (typeof onClose === 'function') {
      onClose();
    }
  }

  function handleSwitchChild() {
    if (typeof onSwitchChild === 'function') {
      onSwitchChild();
      return;
    }

    closeSidebar();
    router.push('/select-child');
  }

  return (
    <aside className={sidebarClassName}>
      <div className={prefix + '-sidebar-inner'}>
        <Link
          className={prefix + '-brand'}
          href="/student-dashboard"
          onClick={closeSidebar}
        >
          <Image
            src="/assets/juniorlabs-jl-logo.png"
            alt=""
            width={42}
            height={36}
            priority
          />
          <span>JuniorLabs</span>
        </Link>

        <nav className={resolvedNavClass} aria-label="Student navigation">
          {STUDENT_NAV_ITEMS.map((item) => {
            const active = isItemActive(pathname, item[2]);

            return (
              <Link
                className={active ? activeClass : ''}
                href={item[2]}
                key={item[1]}
                onClick={closeSidebar}
              >
                <span aria-hidden="true">
                  <SidebarIcon name={item[0]} />
                </span>
                <b>{item[1]}</b>
              </Link>
            );
          })}
        </nav>

        <section className={resolvedChildClass}>
          <div className={resolvedAvatarClass} aria-hidden="true">
            👦
          </div>

          <div>
            <strong>Arjun Sharma</strong>
            <span>Grade 5</span>
          </div>

          <button type="button" onClick={handleSwitchChild}>
            <span>Switch Child</span>
            <b aria-hidden="true">⇄</b>
          </button>
        </section>
      </div>
    </aside>
  );
}

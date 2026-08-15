'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const courses = [
  {
    title: 'Coding Fundamentals',
    grade: 'Grades 3-6',
    text: 'Learn coding basics through fun projects and interactive games.',
    icon: '💻',
    theme: 'purple',
  },
  {
    title: 'Logical Thinking',
    grade: 'Grades 4-8',
    text: 'Sharpen problem-solving skills with puzzles and challenges.',
    icon: '🧠',
    theme: 'green',
  },
  {
    title: 'Public Speaking',
    grade: 'Grades 5-10',
    text: 'Build confidence and express ideas clearly.',
    icon: '🎤',
    theme: 'pink',
  },
  {
    title: 'AI for Kids',
    grade: 'Grades 6-10',
    text: 'Explore artificial intelligence through simple smart projects.',
    icon: '🤖',
    theme: 'blue',
  },
];

const benefits = [
  ['👩‍🏫', 'Expert Mentors', 'Experts who simplify complex concepts.'],
  ['🛡️', 'Safe Learning', 'A secure child-friendly environment.'],
  ['👥', 'Live Practice', 'Interactive classes and hands-on projects.'],
  ['📈', 'Progress Tracking', 'Clear reports that help parents track growth.'],
];

const steps = [
  ['1', '📝', 'Take Evaluation', 'Understand your child’s current strengths.'],
  ['2', '🗺️', 'Get Learning Path', 'Receive a personalized mentor-led plan.'],
  ['3', '▶️', 'Start Lessons', 'Join live classes, projects and activities.'],
  ['4', '🏆', 'Track Growth', 'Monitor progress and celebrate milestones.'],
];

const reviews = [
  ['PS', 'Priya Sharma', 'Bengaluru, India', 'JuniorLabs has transformed the way my son thinks and solves problems.'],
  ['RM', 'Rahul Mehta', 'Mumbai, India', 'The live classes and projects keep my daughter excited every week.'],
  ['AV', 'Anjali Verma', 'Dubai, UAE', 'A safe platform with structured learning and excellent progress tracking.'],
];

const faqs = [
  ['What age groups do you teach?', 'Our core programs are designed for students in Grades 3 to 10.'],
  ['Is prior coding knowledge required?', 'No. Beginners can start from fundamentals and progress step by step.'],
  ['How are classes conducted?', 'Classes are online, interactive and supported by guided projects.'],
  ['How can parents track progress?', 'Parents receive milestone updates and clear progress reports.'],
];

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 20c.6-4.1 2.8-6.2 6.5-6.2s5.9 2.1 6.5 6.2" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M14 7l5 5-5 5" />
    </svg>
  );
}


function DashboardPromoIcon({ name, size = 20 }) {
  const props = {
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
    case 'arrow':
      return (
        <svg {...props}>
          <path d="M5 12h13" />
          <path d="m14 7 5 5-5 5" />
        </svg>
      );

    case 'facebook':
      return (
        <svg {...props}>
          <path d="M14 8h3V4.5A2.5 2.5 0 0 0 14.5 2H12a4 4 0 0 0-4 4v2H5v4h3v10h4V12h3l1-4h-4V6.5c0-1 .5-1.5 1.5-1.5H14V8Z" />
        </svg>
      );

    case 'instagram':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'youtube':
      return (
        <svg {...props}>
          <path d="M21 8.2a3 3 0 0 0-2.1-2.1C17 5.5 12 5.5 12 5.5s-5 0-6.9.6A3 3 0 0 0 3 8.2 31 31 0 0 0 2.5 12 31 31 0 0 0 3 15.8a3 3 0 0 0 2.1 2.1c1.9.6 6.9.6 6.9.6s5 0 6.9-.6a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-3.8 31 31 0 0 0-.5-3.8Z" />
          <path d="m10 9 5 3-5 3V9Z" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg {...props}>
          <path d="M6 9v10M6 5.5v.1M10.5 19V9M10.5 13.5c.8-2.7 6.5-3.7 6.5 2V19" />
        </svg>
      );

    case 'mail':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );

    case 'phone':
      return (
        <svg {...props}>
          <path d="M8.2 3.5 5.5 4.8a2 2 0 0 0-1 2.3c1.5 6.5 5.9 10.9 12.4 12.4a2 2 0 0 0 2.3-1l1.3-2.7-4.2-2-1.4 2c-3.2-1.2-5.5-3.5-6.7-6.7l2-1.4-2-4.2Z" />
        </svg>
      );

    case 'play':
      return (
        <svg {...props}>
          <path d="M5 3.5 18 12 5 20.5V3.5Z" />
        </svg>
      );

    case 'apple':
      return (
        <svg {...props}>
          <path d="M16.8 12.6c0-2 1.7-3 1.8-3.1-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.7-3.1.7-.7 0-1.7-.7-2.8-.7-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.5 2.1 2.6 2 .9 0 1.4-.6 2.7-.6 1.2 0 1.7.6 2.7.6 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.1-.8-2.1-3.7Z" />
          <path d="M14.7 6.5c.6-.7 1-1.8.9-2.8-.9 0-2 .6-2.7 1.3-.6.7-1.1 1.7-1 2.7 1 .1 2.1-.5 2.8-1.2Z" />
        </svg>
      );

    default:
      return null;
  }
}

function InnovationCupTrophy() {
  return (
    <svg
      className="jld-innovation-trophy-svg"
      viewBox="0 0 220 220"
      role="img"
      aria-label="Innovation Cup trophy"
    >
      <defs>
        <linearGradient id="jldCupGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff29b" />
          <stop offset="30%" stopColor="#ffcc25" />
          <stop offset="66%" stopColor="#f39b00" />
          <stop offset="100%" stopColor="#c76d00" />
        </linearGradient>
        <linearGradient id="jldCupDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b4a00" />
          <stop offset="100%" stopColor="#512800" />
        </linearGradient>
        <filter id="jldCupShadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#a86800" floodOpacity=".28" />
        </filter>
      </defs>

      <g filter="url(#jldCupShadow)">
        <path
          d="M73 45h74v42c0 33-17 56-37 56S73 120 73 87V45Z"
          fill="url(#jldCupGold)"
          stroke="#c97d00"
          strokeWidth="4"
        />
        <path
          d="M73 58H49c-18 0-21 28-7 43 11 12 25 13 39 7"
          fill="none"
          stroke="#d48900"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M147 58h24c18 0 21 28 7 43-11 12-25 13-39 7"
          fill="none"
          stroke="#d48900"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <ellipse cx="110" cy="45" rx="37" ry="10" fill="#ffe15c" stroke="#c97d00" strokeWidth="4" />
        <path d="M101 143h18v22h-18z" fill="#d48900" />
        <path d="M88 165h44l10 16H78l10-16Z" fill="url(#jldCupGold)" stroke="#c97d00" strokeWidth="4" />
        <path d="M72 181h76v14H72z" rx="5" fill="url(#jldCupDark)" />
        <circle cx="110" cy="89" r="25" fill="#fff7cf" opacity=".95" />
        <path
          d="M102 103V77h12c8 0 13 4 13 11 0 5-2 9-7 11l8 12h-10l-7-11h-1v11h-8Zm8-18v8h4c3 0 5-1 5-4s-2-4-5-4h-4Z"
          fill="#073b9e"
        />
      </g>
    </svg>
  );
}

export default function JuniorLabsDashboard() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('jld-scroll-page');
    document.body.classList.add('jld-scroll-page');

    return () => {
      document.documentElement.classList.remove('jld-scroll-page');
      document.body.classList.remove('jld-scroll-page');
    };
  }, []);

  return (
    <main className="jld-page">
      <header className="jld-header">
        <div className="jld-container jld-header-row">
          <Link className="jld-brand" href="/dashboard" aria-label="JuniorLabs home">
            <Image
              src="/assets/juniorlabs-jl-logo.png"
              alt=""
              width={42}
              height={36}
              priority
            />
            <span>JuniorLabs</span>
          </Link>

          <nav className={open ? 'jld-nav open' : 'jld-nav'} aria-label="Main navigation">
            <Link href="#home" onClick={() => setOpen(false)}>Home</Link>
            <Link href="#courses" onClick={() => setOpen(false)}>Courses</Link>
            <Link href="#how" onClick={() => setOpen(false)}>How It Works</Link>
            <Link href="#reviews" onClick={() => setOpen(false)}>Reviews</Link>
            <Link href="#faq" onClick={() => setOpen(false)}>FAQ</Link>
            <Link href="#contact" onClick={() => setOpen(false)}>Contact</Link>
          </nav>

          <div className="jld-actions">
            <Link className="jld-login" href="/">
              <UserIcon />
              <span>Parent Login</span>
            </Link>
            <Link className="jld-primary small" href="/create-account">Start Free Evaluation</Link>
          </div>

          <button
            className="jld-menu"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="jld-hero" id="home">
        <div className="jld-container jld-hero-grid">
          <div className="jld-hero-copy">
            <span className="jld-kicker">Live learning for Grades 3-10</span>
            <h1>
              Future-Ready <em>Learning</em> for Curious Kids
            </h1>
            <p>
              Build coding, logical thinking, creativity and confidence through mentor-led classes and AI-powered learning.
            </p>

            <div className="jld-hero-buttons">
              <Link className="jld-primary" href="/create-account">
                Start Free Evaluation
                <Arrow />
              </Link>
              <Link className="jld-secondary" href="#courses">Explore Courses</Link>
            </div>

            <small>Trusted by parents and loved by kids worldwide.</small>
          </div>

          <div className="jld-hero-image" aria-hidden="true">
            <span className="jld-float code">&lt;/&gt;</span>
            <span className="jld-float bot">🤖</span>
            <span className="jld-float bulb">💡</span>

            <Image
              src="/assets/juniorlabs-learning.webp"
              alt=""
              width={1200}
              height={800}
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="jld-stats" aria-label="JuniorLabs achievements">
        <div className="jld-container jld-stat-grid">
          <article><b>👥</b><div><strong>300K+</strong><span>Learners</span></div></article>
          <article><b>🎓</b><div><strong>35K+</strong><span>Courses Completed</span></div></article>
          <article><b>⭐</b><div><strong>4.9/5</strong><span>Parent Rating</span></div></article>
          <article><b>🌐</b><div><strong>120+</strong><span>Countries Reached</span></div></article>
        </div>
      </section>

      <section className="jld-section" id="courses">
        <div className="jld-container">
          <div className="jld-title-row">
            <div><span>Popular programs</span><h2>Featured Courses</h2></div>
            <Link href="#courses">View all courses <Arrow /></Link>
          </div>

          <div className="jld-course-grid">
            {courses.map((course) => (
              <article className="jld-course" key={course.title}>
                <div className={'jld-course-top ' + course.theme}>
                  <small>{course.grade}</small>
                  <i aria-hidden="true">{course.icon}</i>
                  <h3>{course.title}</h3>
                </div>
                <div className="jld-course-body">
                  <p>{course.text}</p>
                  <Link href="/create-account">Explore Course <Arrow /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="jld-section soft">
        <div className="jld-container">
          <div className="jld-title-row simple">
            <div><span>Safe and measurable</span><h2>Why Parents Choose JuniorLabs</h2></div>
          </div>

          <div className="jld-benefit-grid">
            {benefits.map((item, index) => (
              <article className="jld-benefit" key={item[1]}>
                <b className={'c' + index} aria-hidden="true">{item[0]}</b>
                <div><h3>{item[1]}</h3><p>{item[2]}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="jld-section" id="how">
        <div className="jld-container">
          <div className="jld-title-row simple">
            <div><span>A simple learning journey</span><h2>How It Works</h2></div>
          </div>

          <div className="jld-step-grid">
            {steps.map((step) => (
              <article className="jld-step" key={step[0]}>
                <strong>{step[0]}</strong>
                <i aria-hidden="true">{step[1]}</i>
                <div><h3>{step[2]}</h3><p>{step[3]}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="jld-section soft" id="reviews">
        <div className="jld-container">
          <div className="jld-title-row simple">
            <div><span>Real parent experiences</span><h2>Loved by Parents</h2></div>
          </div>

          <div className="jld-review-grid">
            {reviews.map((review) => (
              <article className="jld-review" key={review[1]}>
                <div className="jld-review-head">
                  <b>{review[0]}</b>
                  <span>★★★★★</span>
                </div>
                <blockquote>“{review[3]}”</blockquote>
                <strong>{review[1]}</strong>
                <small>{review[2]}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="jld-section" id="faq">
        <div className="jld-container jld-faq-grid">
          <div>
            <div className="jld-title-row simple">
              <div><span>Quick answers</span><h2>FAQ Preview</h2></div>
            </div>

            <div className="jld-faq-list">
              {faqs.map((faq) => (
                <details key={faq[0]}>
                  <summary>{faq[0]}</summary>
                  <p>{faq[1]}</p>
                </details>
              ))}
            </div>
          </div>


          <aside className="jld-innovation-cup" aria-label="JuniorLabs National Innovation Cup">
            <span className="jld-innovation-spark jld-spark-one" aria-hidden="true">✦</span>
            <span className="jld-innovation-spark jld-spark-two" aria-hidden="true">✦</span>
            <span className="jld-innovation-spark jld-spark-three" aria-hidden="true">✦</span>

            <div className="jld-innovation-art" aria-hidden="true">
              <InnovationCupTrophy />
            </div>

            <div className="jld-innovation-copy">
              <span>Participate in the</span>
              <h2>JuniorLabs National<br />Innovation Cup</h2>
              <p>
                Solve real-world challenges. Win big!<br />
                Certificates, rewards &amp; more.
              </p>
            </div>

            <Link className="jld-innovation-button" href="/create-account">
              <span>Know More</span>
              <DashboardPromoIcon name="arrow" size={17} />
            </Link>
          </aside>

        </div>
      </section>


      <footer className="jld-footer" id="contact">
        <div className="jld-container">
          <div className="jld-footer-grid">
            <section className="jld-footer-about">
              <Link className="jld-footer-brand" href="/dashboard">
                <Image
                  src="/assets/juniorlabs-jl-logo.png"
                  alt=""
                  width={42}
                  height={36}
                />
                <span>JuniorLabs</span>
              </Link>

              <p>Future-ready learning for kids.</p>

              <div className="jld-social" aria-label="JuniorLabs social links">
                <a href="#" aria-label="Facebook"><DashboardPromoIcon name="facebook" /></a>
                <a href="#" aria-label="Instagram"><DashboardPromoIcon name="instagram" /></a>
                <a href="#" aria-label="YouTube"><DashboardPromoIcon name="youtube" /></a>
                <a href="#" aria-label="LinkedIn"><DashboardPromoIcon name="linkedin" /></a>
              </div>

              <div className="jld-store-buttons">
                <a href="#" className="jld-store-button" aria-label="Get it on Google Play">
                  <DashboardPromoIcon name="play" size={25} />
                  <span>
                    <small>GET IT ON</small>
                    <strong>Google Play</strong>
                  </span>
                </a>

                <a href="#" className="jld-store-button" aria-label="Download on the App Store">
                  <DashboardPromoIcon name="apple" size={25} />
                  <span>
                    <small>Download on the</small>
                    <strong>App Store</strong>
                  </span>
                </a>
              </div>
            </section>

            <section className="jld-footer-links">
              <h2>Courses</h2>
              <Link href="#courses">All Courses</Link>
              <Link href="#courses">Coding</Link>
              <Link href="#courses">AI for Kids</Link>
              <Link href="#courses">Public Speaking</Link>
            </section>

            <section className="jld-footer-links">
              <h2>Company</h2>
              <Link href="#home">About Us</Link>
              <Link href="#reviews">Our Mentors</Link>
              <Link href="#contact">Careers</Link>
              <Link href="#contact">Contact Us</Link>
            </section>

            <section className="jld-footer-links">
              <h2>Resources</h2>
              <Link href="#how">How It Works</Link>
              <Link href="#reviews">Reviews</Link>
              <Link href="#faq">FAQ</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </section>

            <section className="jld-footer-contact">
              <h2>Contact Us</h2>

              <a href="mailto:hello@juniorlabs.in">
                <DashboardPromoIcon name="mail" size={18} />
                <span>hello@juniorlabs.in</span>
              </a>

              <a href="tel:+919876543210">
                <DashboardPromoIcon name="phone" size={18} />
                <span>+91 98765 43210</span>
              </a>
            </section>
          </div>

          <div className="jld-copyright">
            <span>© 2026 JuniorLabs. All rights reserved.</span>
            <span>Designed for safe and joyful learning.</span>
          </div>
        </div>
      </footer>

    </main>
  );
}

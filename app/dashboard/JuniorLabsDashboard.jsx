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

          <aside className="jld-cta">
            <div>
              <span>Ready to begin?</span>
              <h2>Ready to unlock your child’s potential?</h2>
              <p>Start with a free evaluation and get a personalized learning plan.</p>
              <Link href="/create-account">
                Start Free Evaluation
                <Arrow />
              </Link>
            </div>
            <i aria-hidden="true">🚀</i>
          </aside>
        </div>
      </section>

      <footer className="jld-footer" id="contact">
        <div className="jld-container">
          <div className="jld-footer-grid">
            <section>
              <Link className="jld-footer-brand" href="/dashboard">
                <Image src="/assets/juniorlabs-jl-logo.png" alt="" width={38} height={32} />
                <span>JuniorLabs</span>
              </Link>
              <p>Empowering young minds with future-ready skills through live interactive learning.</p>
              <div className="jld-social"><a href="#">f</a><a href="#">◎</a><a href="#">▶</a><a href="#">in</a></div>
            </section>

            <section>
              <h2>Courses</h2>
              <Link href="#courses">All Courses</Link>
              <Link href="#courses">Coding</Link>
              <Link href="#courses">AI for Kids</Link>
              <Link href="#courses">Public Speaking</Link>
            </section>

            <section>
              <h2>Company</h2>
              <Link href="#home">About Us</Link>
              <Link href="#reviews">Our Mentors</Link>
              <Link href="#contact">Careers</Link>
              <Link href="#contact">Contact Us</Link>
            </section>

            <section>
              <h2>Resources</h2>
              <Link href="#how">How It Works</Link>
              <Link href="#reviews">Reviews</Link>
              <Link href="#faq">FAQ</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </section>

            <section>
              <h2>Subscribe to our newsletter</h2>
              <p>Get useful learning tips, updates and offers.</p>
              <form onSubmit={(event) => event.preventDefault()}>
                <label className="jld-sr" htmlFor="jld-email">Email address</label>
                <input id="jld-email" type="email" placeholder="Enter your email" required />
                <button type="submit">Subscribe</button>
              </form>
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

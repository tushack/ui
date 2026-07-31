'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const grades = [

  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',

];

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.3" />
      <path d="M5.5 20c.6-4.1 2.8-6.2 6.5-6.2s5.9 2.1 6.5 6.2" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
      <circle cx="12" cy="15" r="1" className="jlca-icon-fill" />
    </svg>
  );
}

function GradeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 9 9-5 9 5-9 5-9-5Z" />
      <path d="M7 12.2V16c2.7 2 7.3 2 10 0v-3.8M21 9v6" />
    </svg>
  );
}

function EyeIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 3 21 21M10.5 7.1A10.5 10.5 0 0 1 12 7c6 0 9.5 5 9.5 5a16 16 0 0 1-2.5 2.8M6.2 6.2C3.8 7.8 2.5 12 2.5 12s3.5 5 9.5 5c1 0 2-.1 2.9-.4" />
      <path d="M9.8 9.8a3.1 3.1 0 0 0 4.4 4.4" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M14 7l5 5-5 5" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12V14h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.2 3-7.3Z" />
      <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.5L15.5 17c-.9.6-2 .9-3.5.9-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.4 13.8A6 6 0 0 1 6.1 12c0-.6.1-1.2.3-1.8V7.6H3.1A10 10 0 0 0 2 12c0 1.6.4 3.1 1.1 4.4l3.3-2.6Z" />
      <path fill="#EA4335" d="M12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.8A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6c.8-2.3 3-4.1 5.6-4.1Z" />
    </svg>
  );
}

function MentorIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="18" r="8" />
      <path d="M10 40c1-9 6-14 14-14s13 5 14 14" />
      <path d="M7 26 4 23l3-3M41 26l3-3-3-3" />
    </svg>
  );
}

function PracticeIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="16" cy="17" r="6" />
      <circle cx="32" cy="17" r="6" />
      <circle cx="24" cy="13" r="7" />
      <path d="M5 41c.7-8 4.4-12 11-12M43 41c-.7-8-4.4-12-11-12M10 41c1-10 5.7-15 14-15s13 5 14 15" />
    </svg>
  );
}

function ProgressIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M8 40V27h7v13M20 40V20h7v20M32 40V12h7v28" />
      <path d="m8 21 9-7 8 3 13-11M33 6h5v5" />
    </svg>
  );
}

const benefits = [
  {
    className: 'jlca-benefit-icon--purple',
    icon: <MentorIcon />,
    title: 'Expert Mentors',
    text: 'Learn from experts who simplify complex concepts.',
  },
  {
    className: 'jlca-benefit-icon--pink',
    icon: <PracticeIcon />,
    title: 'Live Practice',
    text: 'Build real skills through interactive classes and projects.',
  },
  {
    className: 'jlca-benefit-icon--orange',
    icon: <ProgressIcon />,
    title: 'Parent Progress Reports',
    text: 'Track growth and celebrate every achievement.',
  },
];

export default function CreateAccountForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleSubmit(event) {
    const form = event.currentTarget;
    const password = form.elements.password;
    const confirmPassword = form.elements.confirmPassword;

    confirmPassword.setCustomValidity('');

    if (password.value !== confirmPassword.value) {
      event.preventDefault();
      confirmPassword.setCustomValidity('Passwords do not match.');
      confirmPassword.reportValidity();
      return;
    }

    event.preventDefault();

    /*
      Connect your signup API here.

      const formData = new FormData(form);

      await fetch('/api/create-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
    */
  }

  return (
    <main className="jlca-page">
      <section className="jlca-shell" aria-labelledby="create-account-title">
        <aside className="jlca-story" aria-label="JuniorLabs learning advantages">
          <div className="jlca-story-copy">
            <h1>
              Create Your <span>JuniorLabs</span> Account
            </h1>
            <p>
              Join thousands of parents and students on a future-ready learning journey.
            </p>
          </div>

          <div className="jlca-hero" aria-hidden="true">
            <span className="jlca-orbit jlca-orbit--one" />
            <span className="jlca-orbit jlca-orbit--two" />
            <Image
              src="/assets/juniorlabs-learning.webp"
              alt=""
              width={1200}
              height={800}
              priority
              sizes="(max-width: 900px) 0px, 46vw"
            />
          </div>

          <div className="jlca-benefits">
            {benefits.map((benefit) => (
              <article className="jlca-benefit" key={benefit.title}>
                <span className={`jlca-benefit-icon ${benefit.className}`}>
                  {benefit.icon}
                </span>
                <div>
                  <h2>{benefit.title}</h2>
                  <p>{benefit.text}</p>
                </div>
              </article>
            ))}
          </div>
        </aside>

        <section className="jlca-form-panel">
          <div className="jlca-card">
            <header className="jlca-heading">
              <h2 id="create-account-title">Create Account</h2>
              <p>Let&apos;s start by creating your account.</p>
            </header>

            <form className="jlca-form" onSubmit={handleSubmit}>
              <div className="jlca-field">
                <label htmlFor="studentName">Student Name</label>
                <div className="jlca-input">
                  <span className="jlca-input-icon"><UserIcon /></span>
                  <input
                    id="studentName"
                    name="studentName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter student name"
                    minLength={2}
                    required
                  />
                </div>
              </div>

              <div className="jlca-field">
                <label htmlFor="parentEmail">Parent Email</label>
                <div className="jlca-input">
                  <span className="jlca-input-icon"><MailIcon /></span>
                  <input
                    id="parentEmail"
                    name="parentEmail"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Enter parent email address"
                    required
                  />
                </div>
              </div>

              <div className="jlca-field">
                <label htmlFor="phone">Phone Number</label>
                <div className="jlca-phone-row">
                  <div className="jlca-country" aria-label="India country code">
                    <span aria-hidden="true">🇮🇳</span>
                    <strong>+91</strong>
                  </div>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="Enter 10-digit mobile number"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    required
                  />
                </div>
              </div>

              <div className="jlca-field">
                <label htmlFor="grade">Standard / Grade</label>
                <div className="jlca-input jlca-select">
                  <span className="jlca-input-icon"><GradeIcon /></span>
                  <select id="grade" name="grade" defaultValue="" required>
                    <option value="" disabled>Select standard or grade</option>
                    {grades.map((grade) => (
                      <option value={grade} key={grade}>{grade}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="jlca-field">
                <label htmlFor="password">Password</label>
                <div className="jlca-input">
                  <span className="jlca-input-icon"><LockIcon /></span>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Create a strong password"
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    className="jlca-eye"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                  >
                    <EyeIcon visible={showPassword} />
                  </button>
                </div>
              </div>

              <div className="jlca-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="jlca-input">
                  <span className="jlca-input-icon"><LockIcon /></span>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Confirm your password"
                    minLength={8}
                    onInput={(event) => event.currentTarget.setCustomValidity('')}
                    required
                  />
                  <button
                    type="button"
                    className="jlca-eye"
                    onClick={() => setShowConfirmPassword((value) => !value)}
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    aria-pressed={showConfirmPassword}
                  >
                    <EyeIcon visible={showConfirmPassword} />
                  </button>
                </div>
              </div>

              <label className="jlca-terms">
                <input type="checkbox" name="termsAccepted" required />
                <span>
                  I agree to the <Link href="/terms">Terms of Service</Link> and{' '}
                  <Link href="/privacy-policy">Privacy Policy</Link>.
                </span>
              </label>

              <button className="jlca-submit" type="submit">
                <span>Create Account</span>
                <ArrowIcon />
              </button>

    
              <p className="jlca-login-link">
                Already have an account? <Link href="/">Login</Link>
              </p>
            </form>
          </div>
        </section>
      </section>
    </main>
  );
}

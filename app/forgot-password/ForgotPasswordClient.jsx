'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m5 7 7 6 7-6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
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

function BenefitIcon({ type }) {
  if (type === 'quick') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z" />
      </svg>
    );
  }

  if (type === 'family') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5 20c.7-4.7 3-7 7-7s6.3 2.3 7 7" />
      </svg>
    );
  }

  return <ShieldIcon />;
}

const benefits = [
  {
    id: 'secure',
    title: 'Safe & Secure',
    text: 'Your account information stays protected.',
  },
  {
    id: 'quick',
    title: 'Quick Recovery',
    text: 'Return to learning in a few simple steps.',
  },
  {
    id: 'family',
    title: 'Parent Friendly',
    text: 'A simple recovery flow for every family.',
  },
];

const steps = [
  { number: 1, title: 'Enter Email', active: true },
  { number: 2, title: 'Verify OTP', active: false },
  { number: 3, title: 'New Password', active: false },
];

export default function ForgotPasswordClient() {
  const [email, setEmail] = useState('');

  useEffect(() => {
    document.documentElement.classList.add('jlfg-document');
    document.body.classList.add('jlfg-document');

    return () => {
      document.documentElement.classList.remove('jlfg-document');
      document.body.classList.remove('jlfg-document');
    };
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) return;

    // Connect your reset-OTP API here.
    console.log('Reset OTP requested for:', email);
  }

  return (
    <main className="jlfg-page">
      <section className="jlfg-shell" aria-labelledby="forgot-password-title">
        <aside className="jlfg-story" aria-label="JuniorLabs account recovery">
          <div className="jlfg-story-inner">
            <header className="jlfg-story-copy">
              <h1>
                Reset Your
                <span>Password</span>
              </h1>
              <p>
                Don&apos;t worry. Enter your registered email and we&apos;ll help you
                get back to learning.
              </p>
            </header>

            <div className="jlfg-story-image" aria-hidden="true">
              <span className="jlfg-glow" />
              <Image
                src="/assets/juniorlabs-learning.webp"
                alt=""
                width={980}
                height={760}
                priority
              />
            </div>

            <section className="jlfg-benefits" aria-label="Account recovery benefits">
              {benefits.map((benefit) => (
                <article key={benefit.id}>
                  <span className={benefit.id} aria-hidden="true">
                    <BenefitIcon type={benefit.id} />
                  </span>
                  <div>
                    <h2>{benefit.title}</h2>
                    <p>{benefit.text}</p>
                  </div>
                </article>
              ))}
            </section>
          </div>
        </aside>

        <section className="jlfg-form-panel">
          <div className="jlfg-form-inner">
            <Link className="jlfg-brand" href="/login" aria-label="Go to JuniorLabs login">
              <Image
                src="/assets/juniorlabs-jl-logo.png"
                alt=""
                width={38}
                height={34}
                priority
              />
              <span>JuniorLabs</span>
            </Link>

            <div className="jlfg-mobile-image" aria-hidden="true">
              <Image
                src="/assets/juniorlabs-learning.webp"
                alt=""
                width={760}
                height={520}
              />
            </div>

            <header className="jlfg-form-copy">
              <h2 id="forgot-password-title">Forgot Password</h2>
              <p>
                Enter your registered email and we&apos;ll send a verification code
                to reset your password.
              </p>
            </header>

            <form className="jlfg-form" onSubmit={handleSubmit} noValidate>
              <label className="jlfg-field" htmlFor="forgot-email">
                <span>Email Address</span>
                <div>
                  <MailIcon />
                  <input
                    id="forgot-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
              </label>

              <button className="jlfg-submit" type="submit">
                <span>Send Reset OTP</span>
                <ArrowRightIcon />
              </button>

              <Link className="jlfg-back" href="/login">
                <ArrowLeftIcon />
                <span>Back to Login</span>
              </Link>

              <p className="jlfg-security-note">
                <ShieldIcon />
                <span>We&apos;ll send a verification code to your email.</span>
              </p>
            </form>

            <section className="jlfg-steps" aria-label="Password reset progress">
              {steps.map((step, index) => (
                <article key={step.number}>
                  <span className={step.active ? 'is-active' : ''}>{step.number}</span>
                  <strong>{step.title}</strong>
                  {index < steps.length - 1 ? <i aria-hidden="true" /> : null}
                </article>
              ))}
            </section>
          </div>
        </section>
      </section>
    </main>
  );
}

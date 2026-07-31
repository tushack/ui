'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowIcon, EyeIcon, LockIcon, MailIcon, ShieldCheckIcon } from './Icons';

const featureItems = [
  {
    image: '/assets/personalized-learning.webp',
    title: 'Personalized Learning',
    text: 'Adaptive learning paths tailored to each child.',
  },
  {
    image: '/assets/safe-for-kids.webp',
    title: 'Safe for Kids',
    text: 'A secure, ad-free space built just for learners.',
  },
  {
    image: '/assets/progress-tracking.webp',
    title: 'Progress Tracking',
    text: 'Track growth and celebrate every achievement.',
  },
];

export default function JuniorLabsLogin() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    /* Connect your existing login API here.
    await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: formData.get('email'),
        password: formData.get('password'),
        remember: formData.get('remember') === 'on',
      }),
    });
    */
  };

  return (
    <main className="auth-page">
      <section className="auth-shell" aria-labelledby="login-title">
        <aside className="story-panel" aria-label="JuniorLabs learning benefits">
          <div className="story-panel__content">
            <header className="welcome-copy">
              <h1>
                Welcome Back to <span>JuniorLabs</span>
              </h1>
              <p>Continue your child&apos;s learning journey with confidence and joy.</p>
            </header>

            <div className="hero-visual" aria-hidden="true">
              <span className="hero-glow hero-glow--one" />
              <span className="hero-glow hero-glow--two" />
              <Image
                src="/assets/juniorlabs-learning.webp"
                alt=""
                width={1200}
                height={800}
                priority
                sizes="(max-width: 900px) 0px, 55vw"
              />
            </div>

            <div className="feature-strip">
              {featureItems.map((item) => (
                <article className="feature-item" key={item.title}>
                  <Image src={item.image} alt="" width={52} height={52} sizes="44px" />
                  <div>
                    <h2>{item.title}</h2>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </aside>

        <section className="form-panel">
          <div className="login-card">
            <header className="login-heading">
              <h2 id="login-title">Login</h2>
              <p>Welcome back! Please login to continue your learning journey.</p>
            </header>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="field-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrap">
                  <span className="input-icon"><MailIcon /></span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrap">
                  <span className="input-icon"><LockIcon /></span>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-option">
                  <input type="checkbox" name="remember" defaultChecked />
                  <span>Remember Me</span>
                </label>
                <Link href="/forgot-password">Forgot Password?</Link>
              </div>

              <button className="login-button" type="submit">
                <span>Login</span>
                <ArrowIcon />
              </button>

              <p className="signup-copy">
                New to JuniorLabs? <Link href="/create-account">Create Account</Link>
              </p>
            </form>

            <footer className="privacy-note">
              <span><ShieldCheckIcon />Your data is secure and encrypted</span>
              <i aria-hidden="true" />
              <span>We respect your privacy</span>
            </footer>
          </div>
        </section>
      </section>
    </main>
  );
}

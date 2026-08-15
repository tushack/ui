'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import PasswordResetShell from '../PasswordResetShell';

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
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

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 5.5 6v5.8c0 4.7 2.8 7.9 6.5 9.2 3.7-1.3 6.5-4.5 6.5-9.2V6L12 3Z" />
      <path d="m9.5 11.8 1.6 1.6 3.6-3.8" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </svg>
  );
}

export default function CreateNewPasswordClient() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const rules = useMemo(
    () => ({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      number: /\d/.test(password),
      special: /[^A-Za-z0-9]/.test(password),
    }),
    [password]
  );

  const passedCount = Object.values(rules).filter(Boolean).length;
  const strength =
    passedCount <= 1
      ? 'Weak'
      : passedCount <= 3
        ? 'Medium'
        : 'Strong';

  const strengthClass = strength.toLowerCase();
  const passwordsMatch =
    password.length > 0 && password === confirmPassword;
  const canSubmit = passedCount === 4 && passwordsMatch && !submitting;

  function handleSubmit(event) {
    event.preventDefault();

    if (!canSubmit) return;

    setSubmitting(true);

    window.setTimeout(() => {
      router.push('/login');
    }, 700);
  }

  return (
    <PasswordResetShell activeStep={3}>
      <header className="jlpr-copy">
        <h1>Create New Password</h1>
        <p>
          Almost there! Set a strong new password to keep your account safe.
        </p>
      </header>

      <form className="jlpr-form jlpr-password-form" onSubmit={handleSubmit}>
        <label className="jlpr-password-field">
          <span>New Password</span>

          <div>
            <LockIcon />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              placeholder="Enter new password"
              autoComplete="new-password"
              onChange={(event) => setPassword(event.target.value)}
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide new password' : 'Show new password'}
              onClick={() => setShowPassword((value) => !value)}
            >
              <EyeIcon />
            </button>
          </div>
        </label>

        <label className="jlpr-password-field">
          <span>Confirm New Password</span>

          <div>
            <LockIcon />
            <input
              type={showConfirm ? 'text' : 'password'}
              value={confirmPassword}
              placeholder="Confirm new password"
              autoComplete="new-password"
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
            <button
              type="button"
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
              onClick={() => setShowConfirm((value) => !value)}
            >
              <EyeIcon />
            </button>
          </div>
        </label>

        <section className={'jlpr-strength-card ' + strengthClass}>
          <header>
            <strong>Password Strength</strong>
            <span>{strength}</span>
          </header>

          <div className="jlpr-strength-bars" aria-hidden="true">
            {[1, 2, 3, 4].map((item) => (
              <i className={item <= passedCount ? 'is-filled' : ''} key={item} />
            ))}
          </div>

          <p>Use a mix of letters, numbers &amp; symbols for a stronger password.</p>

          <div className="jlpr-rule-grid">
            <span className={rules.length ? 'is-passed' : ''}>
              <CheckIcon />
              At least 8 characters
            </span>

            <span className={rules.uppercase ? 'is-passed' : ''}>
              <CheckIcon />
              One uppercase letter
            </span>

            <span className={rules.number ? 'is-passed' : ''}>
              <CheckIcon />
              One number (0-9)
            </span>

            <span className={rules.special ? 'is-passed' : ''}>
              <CheckIcon />
              One special character (!@#$%)
            </span>
          </div>

          {confirmPassword && !passwordsMatch ? (
            <small className="jlpr-match-error">
              Passwords do not match.
            </small>
          ) : null}
        </section>

        <button
          className="jlpr-primary"
          type="submit"
          disabled={!canSubmit}
        >
          <span>{submitting ? 'Resetting...' : 'Reset Password'}</span>
          <ArrowRightIcon />
        </button>

        <p className="jlpr-secure-note">
          <ShieldIcon />
          <span>Your new password is encrypted and securely stored.</span>
        </p>
      </form>
    </PasswordResetShell>
  );
}

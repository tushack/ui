'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import PasswordResetShell from '../PasswordResetShell';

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

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 7v5h-5" />
      <path d="M19 12a7 7 0 1 0-2 5" />
    </svg>
  );
}

export default function VerifyOtpClient() {
  const router = useRouter();
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [seconds, setSeconds] = useState(28);
  const [submitting, setSubmitting] = useState(false);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = window.setInterval(() => {
      setSeconds((value) => value - 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [seconds]);

  function handleChange(index, value) {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = digit;
    setDigits(next);

    if (digit && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index, event) {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }

    if (event.key === 'ArrowRight' && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  }

  function handlePaste(event) {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6);

    if (!pasted) return;

    const next = ['', '', '', '', '', ''];

    pasted.split('').forEach((digit, index) => {
      next[index] = digit;
    });

    setDigits(next);
    inputsRef.current[Math.min(pasted.length, 6) - 1]?.focus();
  }

  function handleResend() {
    if (seconds > 0) return;

    setDigits(['', '', '', '', '', '']);
    setSeconds(28);
    inputsRef.current[0]?.focus();
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (digits.some((digit) => !digit)) return;

    setSubmitting(true);

    window.setTimeout(() => {
      router.push('/forgot-password/new-password');
    }, 450);
  }

  const complete = digits.every(Boolean);
  const formattedTime = '00:' + String(seconds).padStart(2, '0');

  return (
    <PasswordResetShell activeStep={2}>
      <header className="jlpr-copy">
        <h1>Verify OTP</h1>
        <p>
          We&apos;ve sent a 6-digit verification code to
          <strong> learnwithfun@juniorlabs.com</strong>
        </p>
      </header>

      <form className="jlpr-form jlpr-otp-form" onSubmit={handleSubmit}>
        <fieldset className="jlpr-otp-fieldset">
          <legend>Enter 6-digit Code</legend>

          <div className="jlpr-otp-grid" onPaste={handlePaste}>
            {digits.map((digit, index) => (
              <input
                ref={(element) => {
                  inputsRef.current[index] = element;
                }}
                key={index}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? 'one-time-code' : 'off'}
                maxLength={1}
                value={digit}
                aria-label={'OTP digit ' + (index + 1)}
                onChange={(event) => handleChange(index, event.target.value)}
                onKeyDown={(event) => handleKeyDown(index, event)}
              />
            ))}
          </div>
        </fieldset>

        <p className="jlpr-resend-time">
          <ClockIcon />
          <span>Resend in</span>
          <strong>{formattedTime}</strong>
        </p>

        <button
          className="jlpr-primary"
          type="submit"
          disabled={!complete || submitting}
        >
          <span>{submitting ? 'Verifying...' : 'Verify OTP'}</span>
          <ArrowRightIcon />
        </button>

        <button
          className="jlpr-secondary"
          type="button"
          disabled={seconds > 0}
          onClick={handleResend}
        >
          <RefreshIcon />
          <span>Resend Code</span>
        </button>

        <Link className="jlpr-back" href="/forgot-password">
          <ArrowLeftIcon />
          <span>Back to Forgot Password</span>
        </Link>
      </form>
    </PasswordResetShell>
  );
}

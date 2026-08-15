import Image from 'next/image';
import Link from 'next/link';

function BenefitIcon({ type }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  if (type === 'secure') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M12 3 5.5 6v5.8c0 4.7 2.8 7.9 6.5 9.2 3.7-1.3 6.5-4.5 6.5-9.2V6L12 3Z" />
        <path d="m9.5 11.8 1.6 1.6 3.6-3.8" />
      </svg>
    );
  }

  if (type === 'quick') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 20c.7-4.7 3-7 7-7s6.3 2.3 7 7" />
    </svg>
  );
}

const benefits = [
  {
    id: 'secure',
    title: 'Safe & Secure',
    text: 'Your data is protected with top security.',
  },
  {
    id: 'quick',
    title: 'Quick Recovery',
    text: 'Get back to learning in just a few steps.',
  },
  {
    id: 'family',
    title: 'Parent Friendly',
    text: 'Designed with kids and parents in mind.',
  },
];

export default function PasswordResetShell({
  children,
  activeStep,
  mobileImage = true,
}) {
  const steps = [
    { id: 1, title: 'Enter Email' },
    { id: 2, title: 'Verify OTP' },
    { id: 3, title: 'Create New Password' },
  ];

  return (
    <main className="jlpr-page">
      <section className="jlpr-shell">
        <aside className="jlpr-story-panel" aria-label="Password reset assistance">
          <div className="jlpr-story-content">
            <header className="jlpr-story-copy">
              <h1>
                Reset Your
                <span>Password</span>
              </h1>
              <p>
                Don&apos;t worry! We&apos;ll help you get back to learning safely
                in just a few simple steps.
              </p>
            </header>

            <div className="jlpr-hero" aria-hidden="true">
              <span className="jlpr-glow jlpr-glow-one" />
              <span className="jlpr-glow jlpr-glow-two" />
              <Image
                src="/assets/juniorlabs-learning.webp"
                alt=""
                width={980}
                height={760}
                priority
              />
            </div>

            <div className="jlpr-benefits">
              {benefits.map((benefit) => (
                <article className="jlpr-benefit" key={benefit.id}>
                  <span className={'jlpr-benefit-icon ' + benefit.id} aria-hidden="true">
                    <BenefitIcon type={benefit.id} />
                  </span>

                  <div>
                    <h2>{benefit.title}</h2>
                    <p>{benefit.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="jlpr-clouds" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </aside>

        <section className="jlpr-form-panel">
          <div className="jlpr-form-inner">
            <Link className="jlpr-brand" href="/login" aria-label="JuniorLabs login">
              <Image
                src="/assets/juniorlabs-jl-logo.png"
                alt=""
                width={40}
                height={34}
                priority
              />
              <span>JuniorLabs</span>
            </Link>

            {mobileImage ? (
              <div className="jlpr-mobile-hero" aria-hidden="true">
                <Image
                  src="/assets/juniorlabs-learning.webp"
                  alt=""
                  width={760}
                  height={560}
                />
              </div>
            ) : null}

            <div className="jlpr-form-content">
              {children}
            </div>

            <section className="jlpr-steps" aria-label="Password reset steps">
              {steps.map((step, index) => (
                <div className="jlpr-step" key={step.id}>
                  <span
                    className={
                      step.id <= activeStep
                        ? 'jlpr-step-circle is-active'
                        : 'jlpr-step-circle'
                    }
                  >
                    {step.id}
                  </span>

                  <strong>{step.title}</strong>

                  {index < steps.length - 1 ? (
                    <i className="jlpr-step-divider" aria-hidden="true" />
                  ) : null}
                </div>
              ))}
            </section>
          </div>
        </section>
      </section>
    </main>
  );
}

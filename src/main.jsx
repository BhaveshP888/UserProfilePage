import React, { useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Classic } from '@theme-toggles/react';
import { SiReact, SiJavascript, SiTypescript } from 'react-icons/si';
import { FiCode } from 'react-icons/fi';
import '@theme-toggles/react/styles/classic.css';
import '@fontsource-variable/plus-jakarta-sans';
import PROFILE from './profileDetails.json'; // Edit your profile and links here.
import './styles.css';

function SkillIcon({ skill }) {
  const Icon = { react: SiReact, javascript: SiJavascript, typescript: SiTypescript }[skill.toLowerCase()] || FiCode;
  return <Icon aria-hidden="true" focusable="false" />;
}

const skillBadgeStyles = {
  react: 'text-[#087c98] dark:text-[#61dafb]',
  javascript: 'text-[#806700] dark:text-[#f7df1e]',
  typescript: 'text-[#2464a5] dark:text-[#78b5f5]',
};

function SocialIcon({ type }) {
  return type === 'github' ? (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.1-1.47-1.1-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.5 9.5 0 0 1 12 6.99c.85 0 1.7.12 2.49.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.35 4.69-4.58 4.94.36.31.68.92.68 1.85v3.58c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5.2 3.5a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.5 9h3.4v11.5H3.5V9Zm5.7 0h3.3v1.6h.05a3.6 3.6 0 0 1 3.25-1.85c3.48 0 4.12 2.3 4.12 5.27v6.48h-3.43v-5.74c0-1.37-.03-3.12-1.9-3.12-1.91 0-2.2 1.49-2.2 3.02v5.84H9.2V9Z" />
    </svg>
  );
}

function ProfileCard({ theme, onToggle }) {
  const initials = PROFILE.name.trim().split(/\s+/).slice(0, 2)
    .map((part) => part[0].toUpperCase()).join('');
  const emailLink = `mailto:${PROFILE.email}?subject=Hello%20from%20your%20profile%20card&body=Hi%2C%20I%20saw%20your%20profile%20and%20wanted%20to%20connect.`;

  return (
    <>
      <article className="w-full max-w-[440px] overflow-hidden rounded-3xl border border-card-border bg-card shadow-[var(--shadow)]" aria-labelledby="profile-name">
        <div className="relative h-[110px] overflow-hidden bg-[image:var(--banner)] before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(125deg,transparent_35%,rgb(255_255_255/10%)_35%,rgb(255_255_255/10%)_52%,transparent_52%)] after:pointer-events-none after:absolute after:-top-[110px] after:right-[15%] after:size-[180px] after:rotate-[35deg] after:rounded-[42px] after:border after:border-white/25 after:shadow-[0_0_0_14px_rgb(255_255_255/3%),0_0_0_15px_rgb(255_255_255/10%)]">
          <Classic className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full border border-white/30 bg-white/15 p-0 text-lg text-white backdrop-blur-[10px] transition-colors hover:bg-white/25 focus-visible:outline-white" toggled={theme === 'dark'}
            aria-label="Dark mode" title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggle} />
        </div>
        <div className="px-6 pb-6 max-[400px]:px-[18px] max-[400px]:pb-[18px]">
          <div className="relative -mt-[42px] flex items-end justify-between gap-3">
            <div className="grid size-[90px] shrink-0 place-items-center rounded-[20px] border-[5px] border-card bg-[linear-gradient(145deg,#edf0ff,#cbd4f5)] text-[29px] font-extrabold tracking-[-0.06em] text-[#454b90] shadow-[inset_0_1px_0_rgb(255_255_255/55%)]" aria-hidden="true">{initials}</div>
            <span className="mb-[5px] inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-status px-2.5 py-1 text-xs font-semibold text-status-text"><span className="size-[7px] shrink-0 rounded-full bg-status-dot" aria-hidden="true" />{PROFILE.availabilityStatus}</span>
          </div>
          <header className="mt-4">
            <h1 id="profile-name" className="text-[clamp(27px,7vw,34px)] leading-[1.16] font-bold tracking-[-0.015em] wrap-anywhere [word-spacing:0.08em]">{PROFILE.name}</h1>
            <p className="mt-1 text-base leading-6 font-semibold">{PROFILE.role}</p>
            <p className="mt-[3px] flex items-center gap-1 text-[13px] leading-5 text-muted">
              <svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {PROFILE.location}
            </p>
          </header>
          <p className="mt-4 mb-5 text-sm leading-[1.65] text-muted">{PROFILE.bio}</p>
          <section aria-labelledby="skills-heading">
            <h2 id="skills-heading" className="mb-2.5 text-[11px] leading-4 font-bold tracking-[0.08em] text-muted uppercase">Technical skills</h2>
            <ul className="flex flex-wrap gap-1.5">
              {PROFILE.skills.map((skill) => (
                <li key={skill} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-tile px-2.5 py-1 text-xs font-semibold leading-4">
                  <span className={`shrink-0 [&_svg]:size-3.5 ${skillBadgeStyles[skill.toLowerCase()] || 'text-muted'}`}>
                    <SkillIcon skill={skill} />
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
          </section>
          <footer className="mt-5 flex gap-2 border-t border-line pt-4">
            <a className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-accent text-sm font-bold text-on-accent shadow-sm transition-[filter,transform] hover:brightness-110 active:scale-[0.98] motion-reduce:transform-none" href={emailLink}>
              <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              Reach Out
            </a>
            {['github', 'linkedin'].map((type) => (
              <a className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-tile text-ink transition hover:-translate-y-0.5 hover:bg-tile-hover active:translate-y-0 motion-reduce:transform-none [&_svg]:size-5" key={type} href={PROFILE[type]} target="_blank"
                rel="noreferrer" aria-label={type === 'github' ? 'GitHub (opens in new tab)' : 'LinkedIn (opens in new tab)'}>
                <SocialIcon type={type} />
              </a>
            ))}
          </footer>
        </div>
      </article>
    </>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('profile-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  useLayoutEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    try {
      localStorage.setItem('profile-theme', theme);
    } catch {
      // Theme switching remains available without storage.
    }
  }, [theme]);
  return (
    <main className="grid min-h-dvh place-items-center bg-page bg-[image:radial-gradient(ellipse_420px_380px_at_center,var(--glow),transparent_100%)] px-4 py-8">
      <ProfileCard theme={theme} onToggle={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

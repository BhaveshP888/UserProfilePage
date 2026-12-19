import React, { useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Classic } from '@theme-toggles/react';
import '@theme-toggles/react/styles/classic.css';
import '@fontsource-variable/plus-jakarta-sans';
import PROFILE from './profileDetails.json'; // Edit your profile and links here.
import './styles.css';

function SkillIcon({ skill }) {
  if (skill.toLowerCase() === 'react') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="14" ry="5.5" />
        <ellipse cx="16" cy="16" rx="14" ry="5.5" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="14" ry="5.5" transform="rotate(120 16 16)" />
        <circle cx="16" cy="16" r="2.3" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  const label = { javascript: 'JS', typescript: 'TS' }[skill.toLowerCase()];
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="26" height="26" rx="5" />
      {label
        ? <text x="16" y="21" textAnchor="middle" fill="currentColor" stroke="none" fontSize="14" fontWeight="700">{label}</text>
        : <path d="m13 11-5 5 5 5m6-10 5 5-5 5" strokeWidth="1.8" />}
    </svg>
  );
}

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
  const [activeSkill, setActiveSkill] = useState(null);
  const initials = PROFILE.name.trim().split(/\s+/).slice(0, 2)
    .map((part) => part[0].toUpperCase()).join('');
  const emailLink = `mailto:${PROFILE.email}?subject=Hello%20from%20your%20profile%20card&body=Hi%2C%20I%20saw%20your%20profile%20and%20wanted%20to%20connect.`;

  return (
    <>
      <article className="profile-card" aria-labelledby="profile-name">
        <div className="cover">
          <Classic className="theme-toggle" toggled={theme === 'dark'}
            aria-label="Dark mode" title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggle} />
        </div>
        <div className="card-content">
          <div className="avatar-row">
            <div className="avatar" aria-hidden="true">{initials}</div>
            <span className="availability"><span aria-hidden="true" />{PROFILE.availabilityStatus}</span>
          </div>
          <header className="identity">
            <h1 id="profile-name">{PROFILE.name}</h1>
            <p className="role">{PROFILE.role}</p>
            <p className="location">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {PROFILE.location}
            </p>
          </header>
          <p className="bio">{PROFILE.bio}</p>
          <section className="skills" aria-labelledby="skills-heading">
            <h2 id="skills-heading">Technical skills</h2>
            <ul className="skill-grid">
              {PROFILE.skills.map((skill) => (
                <li key={skill}>
                  <button type="button" className={`skill-tile${activeSkill === skill ? ' active' : ''}`}
                    aria-expanded={activeSkill === skill} aria-controls="skill-note"
                    onClick={() => setActiveSkill((current) => current === skill ? null : skill)}>
                    <SkillIcon skill={skill} /><span>{skill}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div id="skill-note" className={`skill-note${activeSkill ? ' open' : ''}`} aria-live="polite"
              aria-hidden={!activeSkill}>
              <div><p>{activeSkill ? PROFILE.skillNotes?.[activeSkill] || `I build projects with ${activeSkill}.` : ''}</p></div>
            </div>
          </section>
          <footer className="actions">
            <a className="reach-button" href={emailLink}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              Reach Out
            </a>
            {['github', 'linkedin'].map((type) => (
              <a className="social-button" key={type} href={PROFILE[type]} target="_blank"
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
    <main className="page">
      <ProfileCard theme={theme} onToggle={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

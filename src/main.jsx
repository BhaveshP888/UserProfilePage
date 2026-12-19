import React, { useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Classic } from '@theme-toggles/react';
import '@theme-toggles/react/styles/classic.css';
import profile from './profileDetails.json';
import './styles.css';

function ProfileCard({ details }) {
  const initials = details.name.trim().split(/\s+/).slice(0, 2)
    .map((part) => part[0].toUpperCase()).join('');

  return (
    <article className="profile-card" aria-labelledby="profile-name">
      <header className="profile-header">
        <div className="avatar" aria-hidden="true">{initials}</div>
        <h1 id="profile-name">{details.name}</h1>
        <p className="role">{details.role}</p>
      </header>
      <section className="skills" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Technical skills</h2>
        <ul className="skill-list">
          {details.skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>
    </article>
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
      // The toggle still works when browser storage is unavailable.
    }
  }, [theme]);

  return (
    <main className="page">
      <Classic
        className="theme-toggle"
        toggled={theme === 'dark'}
        aria-label="Dark mode"
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
      />
      <ProfileCard details={profile} />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

import { lazy, Suspense } from "react";
import {
  profile,
  experience,
  skills,
  work,
  publications,
  education,
  socials,
} from "./data";
import ParticlesBg from "./components/ParticlesBg";
import "./App.css";

const HeroScene = lazy(() => import("./components/HeroScene"));

export default function App() {
  return (
    <div className="page">
      <ParticlesBg />
      <header className="topbar">
        <span className="brand">NM</span>
        <nav>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <Suspense fallback={<div className="scene-fallback" aria-hidden />}>
          <HeroScene />
        </Suspense>
        <div className="hero-content">
          <p className="eyebrow">{profile.roles.join("  ·  ")}</p>
          <h1>{profile.name}</h1>
          <p className="role-line">
            {profile.title} <span className="at">@ {profile.company}</span>
          </p>
          <p className="tagline">{profile.tagline}</p>
          <div className="hero-cta">
            <a className="btn primary" href="#experience">
              View experience
            </a>
            <a
              className="btn ghost"
              href={socials[0].href}
              target="_blank"
              rel="noreferrer"
            >
              Connect
            </a>
          </div>
        </div>
        <a className="scroll-hint" href="#about" aria-label="Scroll down">
          ↓
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="band">
        <h2>About</h2>
        <p className="lead">{profile.summary}</p>
        <p className="meta-line">
          📍 {profile.location}
        </p>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="band">
        <h2>Experience</h2>
        <div className="timeline">
          {experience.map((e) => (
            <article key={e.role} className="exp">
              <div className="exp-head">
                <h3>{e.role}</h3>
                <span className="exp-period">{e.period}</span>
              </div>
              <p className="exp-org">{e.org}</p>
              <ul>
                {e.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="band">
        <h2>Technical Skills</h2>
        <div className="grid">
          {skills.map((s) => (
            <div key={s.label} className="card static">
              <h3>{s.label}</h3>
              <p>{s.items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REPRESENTATIVE WORK */}
      <section id="work" className="band">
        <h2>Representative Architecture Work</h2>
        <div className="grid">
          {work.map((w) => (
            <div key={w.title} className="card static">
              <h3>{w.title}</h3>
              <p>{w.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH + EDUCATION */}
      <section id="research" className="band">
        <h2>Publications & Patent</h2>
        <ul className="pub-list">
          {publications.map((pub) => (
            <li key={pub.title}>
              <span className="pub-meta">{pub.meta}</span>
              <span className="pub-title">{pub.title}</span>
            </li>
          ))}
        </ul>

        <h2 className="sub">Education</h2>
        <p className="lead">
          {education.degree} — {education.school}
          <span className="muted"> · {education.year}</span>
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="band contact">
        <h2>Let's build something at the edge</h2>
        <div className="chips">
          {socials.map((s) => (
            <a
              key={s.label}
              className="chip big"
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
            >
              {s.label}
            </a>
          ))}
        </div>
      </section>

      <footer>
        <span>© {profile.name}</span>
        <span>Built with React Three Fiber</span>
      </footer>
    </div>
  );
}

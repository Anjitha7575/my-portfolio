import { useEffect, useState } from 'react';
import Icon from './components/Icon.jsx';
import { profile, highlights, about, experience, techStack, projects, learning } from './data.js';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
];

// Underlines the nav link for the section you're looking at.
function useActiveSection() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function Nav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a href="#home" className="logo">{profile.logo}</a>
      <nav className={`links ${open ? 'open' : ''}`}>
        {navLinks.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={active === l.id ? 'on' : ''}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <a href="#contact" className="btn btn-out nav-cta">Contact me <span>✦</span></a>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
        <Icon name={open ? 'close' : 'menu'} />
      </button>
    </header>
  );
}

function ResumeButton() {
  const [open, setOpen] = useState(false);
  return (
    <div className="resume">
      <button className="btn btn-out" onClick={() => setOpen(!open)} aria-expanded={open}>
        Download resume <span>✦</span>
      </button>
      {open && (
        <div className="resume-list">
          {profile.resumes.map((r) => (
            <a key={r.file} href={r.file} target="_blank" rel="noreferrer">{r.label}</a>
          ))}
        </div>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <img className="hero-bg" src={profile.heroImage} alt="" />
      <div className="hero-shade" />
      <div className="hero-text">
        <div className="me">
          {profile.photo && <img className="avatar" src={profile.photo} alt={profile.fullName} />}
          <p className="hello">Hi, I'm</p>
        </div>
        <h1 className="name">{profile.name}</h1>
        <div className="role">
          {profile.roles[0]} <span className="accent">✦</span> {profile.roles[1]}
        </div>
        <p className="tagline">{profile.tagline}</p>
        <div className="btns">
          <a href="#projects" className="btn btn-fill">View my work</a>
          <ResumeButton />
        </div>
      </div>
      {profile.openToWork && (
        <div className="open-tag"><i /> Open to work</div>
      )}
    </section>
  );
}

function Highlights() {
  return (
    <section className="strip">
      {highlights.map((h) => (
        <div className="strip-item" key={h.title}>
          <span className="accent"><Icon name={h.icon} size={28} /></span>
          <div>
            <b>{h.title}</b>
            <span>{h.sub}</span>
          </div>
        </div>
      ))}
    </section>
  );
}

function AboutWorkTools() {
  return (
    <section className="overview-layout">
      <div className="box about-card" id="about">
        <div className="box-head"><h2>About me</h2><span className="sun-mark">✦</span></div>
        <div className="about-copy">
          {about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </div>
        <a className="text-link" href="#work">Explore my experience <span>→</span></a>
        <div className="about-decoration">✿</div>
      </div>

      <Projects />

      <div className="box tech-card">
        <div className="box-head"><h2>Tech stack</h2><span className="sun-mark">⌘</span></div>
        <ul className="stack-list">
          {techStack.map((t) => (
            <li key={t.group}>
              <b>{t.group}</b>
              <span>{t.items}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="box currently-card">
        <div className="box-head"><h2>Currently</h2><span className="sun-mark">◎</span></div>
        <ul className="currently-list">
          <li>Building AI agents and practical evaluation projects</li>
          <li>Exploring system design and frontend architecture</li>
          <li>Preparing for Senior / Staff engineering opportunities</li>
          <li>Learning, experimenting, and sharing what I discover</li>
        </ul>
      </div>
    </section>
  );
}

function WorkExperience() {
  return (
    <section className="box work-card" id="work">
      <div className="box-head"><h2>Work experience</h2><span className="cap muted">Career journey</span></div>
      <ul className="work-list">
        {experience.map((job) => (
          <li key={job.company}>
            <span className="years">{job.years}</span>
            <div>
              <b>{job.role}, {job.company}</b>
              {job.points.length > 0 && (
                <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Projects() {
  return (
    <section className="box overview-projects" id="projects">
      <div className="box-head">
        <span className="cap">Selected projects ✦</span>
        <a className="cap muted" href={profile.github} target="_blank" rel="noreferrer">
          View all on GitHub ✦
        </a>
      </div>
      <div className="projects">
        {projects.map((p) => (
          <div className="project" key={p.title}>
            <div className="p-head">
              <div>
                <div className="p-title"><b>{p.title}</b></div>
                <p className="p-sub">{p.sub}</p>
              </div>
              {p.link && (
                <a
                  className="p-link"
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.title} on GitHub`}
                  title="View code on GitHub"
                >
                  <Icon name="github" size={18} />
                </a>
              )}
            </div>
            <div className={`thumb thumb-${p.color}`}>
              <div className="thumb-big">{p.big}</div>
              <div className="thumb-small">{p.small}</div>
              {p.bar !== null && (
                <div className="bar"><i style={{ width: `${p.bar}%` }} /></div>
              )}
            </div>
            <p className="p-desc">{p.desc}</p>
            <div className="tags">
              {p.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <section className="box" id="contact">
      <div className="three foot">
        <div className="col">
          <p className="cta">Let's build something<span className="script">together</span></p>
          <a className="btn btn-out" href={`mailto:${profile.email}`}>Send me a message <span>✦</span></a>
        </div>

        <div className="col">
          <h2>Education &amp; learning</h2>
          <ul className="learn">
            {learning.map((l) => (
              <li key={l.title}>
                {l.link ? (
                  <a href={l.link} target="_blank" rel="noreferrer"><b>{l.title}</b></a>
                ) : (
                  <b>{l.title}</b>
                )}
                <span>{l.where}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col">
          <h2>Find me</h2>
          <a className="contact-line" href={`mailto:${profile.email}`}><Icon name="mail" size={20} />{profile.email}</a>
          <a className="contact-line" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={20} />github.com/Anjitha7575</a>
          <a className="contact-line" href={profile.leetcode} target="_blank" rel="noreferrer"><Icon name="code" size={20} />leetcode.com/u/anjitha</a>
          <span className="contact-line"><Icon name="pin" size={20} />{profile.location}</span>
        </div>
      </div>
      <div className="thanks cap">Thank you for visiting ✦</div>
    </section>
  );
}

export default function App() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <Highlights />
        <AboutWorkTools />
        <WorkExperience />
        <Footer />
      </main>
    </div>
  );
}

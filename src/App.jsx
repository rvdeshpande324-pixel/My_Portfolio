import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Mail, MapPin, MoveUpRight } from 'lucide-react';
import { awards, education, profile, projects, skillGroups } from './content.js';
import ProjectCard from './components/ProjectCard.jsx';
import { ButtonLink, PageIntro, SectionHeading, SiteLayout } from './components/SiteLayout.jsx';

const pageMeta = {
  '/': ['Rudra Deshpande — Software Developer', 'Information Technology undergraduate building thoughtful, reliable software.'],
  '/about': ['About — Rudra Deshpande', 'Learn about Rudra Deshpande, an Information Technology undergraduate at PICT, Pune.'],
  '/projects': ['Projects — Rudra Deshpande', 'Selected web application and software projects by Rudra Deshpande.'],
  '/skills': ['Skills — Rudra Deshpande', 'Technical skills and education of Rudra Deshpande.'],
  '/contact': ['Contact — Rudra Deshpande', 'Get in touch with Rudra Deshpande about internships and opportunities.'],
};

function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = pageMeta[pathname] || pageMeta['/'];
    document.title = title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) { tag = document.createElement('meta'); tag.name = 'description'; document.head.appendChild(tag); }
    tag.content = description;
  }, [pathname]);
  return null;
}

function Home() {
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" />{profile.availability}</p>
          <h1 id="hero-title">Thoughtful code.<br /><span>Useful things.</span></h1>
          <p className="hero-summary">I’m <strong>{profile.name}</strong>, an Information Technology undergraduate at PICT, Pune. I build web applications and explore how software can make everyday work a little better.</p>
          <div className="hero-actions">
            <ButtonLink to="/projects">Explore my work</ButtonLink>
            <ButtonLink to="/contact" variant="secondary">Get in touch</ButtonLink>
          </div>
        </div>
        <div className="hero-aside" aria-label="Profile summary">
          <p className="mono-label">PROFILE / PUNE, INDIA</p>
          <div className="aside-rule" />
          <p className="aside-value">Information Technology</p>
          <p className="aside-detail">PICT · Pune, India</p>
          <div className="aside-rule" />
          <p className="aside-value">Focused on</p>
          <p className="aside-detail">Web engineering, AI/ML<br />and application security</p>
          <a className="scroll-cue" href="#selected-work"><ArrowDown size={15} /> Scroll to explore</a>
        </div>
        <span className="hero-index mono-label" aria-hidden="true">01 — 05</span>
      </section>

      <section id="selected-work" className="section-block container">
        <SectionHeading eyebrow="Selected work" title="A few things I’ve built" link={<Link className="text-link" to="/projects">All projects <ArrowRight size={15} /></Link>} />
        <div className="project-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
      </section>

      <section className="statement-band">
        <div className="container statement-inner">
          <p className="eyebrow"><span className="eyebrow-line" />A little about how I work</p>
          <p className="statement">Curiosity drives the first question.<br /><span>Care shapes the final detail.</span></p>
          <Link className="text-link" to="/about">More about me <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="section-block container skills-preview">
        <SectionHeading eyebrow="My toolkit" title="The building blocks" link={<Link className="text-link" to="/skills">View all skills <ArrowRight size={15} /></Link>} />
        <div className="preview-tags">{['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'C++', 'REST APIs', 'Git'].map(skill => <span key={skill} className="preview-tag">{skill}</span>)}</div>
      </section>
      <ContactBanner />
    </>
  );
}

function About() {
  return (
    <div className="container page-shell">
      <PageIntro eyebrow="About me" title={<>A developer in<br />the making<span className="accent-dot">.</span></>} description={profile.intro} />
      <div className="about-grid">
        <div className="about-main">
          <p className="eyebrow"><span className="eyebrow-line" />The short version</p>
          <p className="large-copy">I’m studying Information Technology at <strong>PICT, Pune</strong>, where I’m strengthening my foundations in programming, systems, and software development.</p>
          <p className="body-copy">My projects have given me the chance to work across the stack—from building REST APIs and database models to shaping responsive interfaces. I like understanding how each part fits together, and I’m learning to make the result more reliable and easier to use.</p>
          <p className="body-copy">Outside coursework, I’m curious about AI/ML, application security, and cloud-based software. I’m looking for opportunities to contribute, learn from experienced teams, and keep improving through real work.</p>
          <div className="about-actions"><ButtonLink href={profile.resume}>Download résumé</ButtonLink><ButtonLink to="/contact" variant="secondary">Let’s connect</ButtonLink></div>
        </div>
        <aside className="about-aside">
          <div className="about-aside-mark">RD<span>.</span></div>
          <p className="mono-label">QUICK FACTS</p>
          <div className="fact-row"><span>Based in</span><strong><MapPin size={14} />Pune, India</strong></div>
          <div className="fact-row"><span>Studying</span><strong>Information Technology</strong></div>
          <div className="fact-row"><span>University</span><strong>Savitribai Phule Pune University</strong></div>
          <div className="fact-row"><span>Current CGPA</span><strong>8.11</strong></div>
          <div className="fact-row"><span>Open to</span><strong>Internship opportunities</strong></div>
        </aside>
      </div>
      <section className="subsection">
        <SectionHeading eyebrow="My journey" title="Education" />
        <div className="timeline">{education.map((item, i) => <article className="timeline-item" key={item.institution}><span className="timeline-index">0{i + 1}</span><div><h3>{item.degree}</h3><p className="timeline-school">{item.institution}</p><p className="body-copy">{item.detail}</p></div><div className="timeline-meta"><span>{item.period}</span><span>{item.location}</span></div></article>)}</div>
      </section>
    </div>
  );
}

function Projects() {
  return <div className="container page-shell"><PageIntro eyebrow="Selected work" title={<>Projects<span className="accent-dot">.</span></>} description="A selection of applications I’ve worked on. The descriptions reflect the résumé; repository and live-demo links will be added when available." /><div className="project-grid project-grid-page">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div><section className="subsection project-note"><Code2 size={19} /><p>These projects are part of an ongoing learning journey. I’m continuing to refine the code, documentation, and deployment experience.</p></section></div>;
}

function Skills() {
  return <div className="container page-shell"><PageIntro eyebrow="Capabilities" title={<>Skills &amp; tools<span className="accent-dot">.</span></>} description="Technologies and concepts I’ve worked with through coursework and projects. The list reflects my résumé and will evolve as I gain experience." /><div className="skills-layout"><div className="skill-groups">{skillGroups.map((group, i) => <section className="skill-group" key={group.name}><div className="skill-group-head"><span className="mono-label">0{i + 1}</span><h2>{group.name}</h2></div><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></section>)}</div><aside className="skills-aside"><p className="eyebrow"><span className="eyebrow-line" />Currently interested in</p><h2>Where I’m<br />looking next.</h2><p className="body-copy">AI/ML, application security, and building reliable software for the cloud.</p><div className="interest-list"><span>01 / Applied AI</span><span>02 / Secure applications</span><span>03 / Cloud systems</span></div></aside></div><section className="subsection award-section"><SectionHeading eyebrow="Recognition" title="Milestone" />{awards.map(award => <article className="award-card" key={award.title}><span className="award-symbol">✳</span><div><h3>{award.title}</h3><p>{award.detail}</p></div><span className="mono-label">2023</span></article>)}</section></div>;
}

function Contact() {
  return <div className="container page-shell contact-page"><PageIntro eyebrow="Contact" title={<>Let’s start a<br />conversation<span className="accent-dot">.</span></>} description="I’m open to internship opportunities and conversations about building useful software. If something here resonates, I’d be glad to hear from you." /><div className="contact-grid"><div className="contact-main"><p className="eyebrow"><span className="eyebrow-line" />The best way to reach me</p><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}<MoveUpRight size={21} aria-hidden="true" /></a><p className="body-copy">Email is the quickest way to get in touch. I’ll get back to you as soon as I can.</p><a className="button button-primary contact-email-button" href={`mailto:${profile.email}`}><Mail size={16} /> Write an email <ArrowUpRight size={16} /></a></div><aside className="contact-aside"><p className="mono-label">ELSEWHERE</p><a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-social">LinkedIn <ArrowUpRight size={16} /></a>{profile.github.includes('[REPLACE]') ? <div className="contact-social placeholder-link"><span>GitHub profile URL to add</span></div> : <a href={profile.github} target="_blank" rel="noreferrer" className="contact-social">GitHub <ArrowUpRight size={16} /></a>}<div className="contact-location"><MapPin size={16} /><span>{profile.location}</span></div></aside></div><div className="contact-bottom"><span className="mono-label">CURRENTLY</span><span><span className="status-dot" />{profile.availability}</span></div></div>;
}

function ContactBanner() {
  return <section className="contact-banner"><div className="container contact-banner-inner"><div><p className="eyebrow"><span className="eyebrow-line" />Have an opportunity?</p><h2>Let’s build something<br /><span>worthwhile.</span></h2></div><ButtonLink to="/contact" variant="light">Get in touch</ButtonLink></div></section>;
}

function NotFound() {
  return <div className="container page-shell not-found"><p className="eyebrow"><span className="eyebrow-line" />404 / PAGE NOT FOUND</p><h1>This page wandered<br />off course<span className="accent-dot">.</span></h1><Link className="text-link" to="/">Return home <ArrowRight size={15} /></Link></div>;
}

export default function App() {
  return <><Seo /><SiteLayout><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/projects" element={<Projects />} /><Route path="/skills" element={<Skills />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></SiteLayout></>;
}

import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { profile, projects } from './portfolio'
import { FeaturedProjects, ProjectList, ProjectPage } from './Projects'
import desk from './assets/desk.webp'
import './styles.css'

function ContactIcon({ kind }) {
  if (kind === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.34-3.79-1.34-.51-1.3-1.25-1.64-1.25-1.64-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.64 1.23 3.29.94.1-.73.39-1.23.71-1.51-2.49-.28-5.11-1.24-5.11-5.55 0-1.23.44-2.23 1.16-3.01-.12-.29-.5-1.43.11-2.97 0 0 .95-.3 3.09 1.15a10.72 10.72 0 0 1 5.62 0c2.15-1.46 3.09-1.15 3.09-1.15.61 1.54.23 2.68.11 2.97.72.78 1.16 1.78 1.16 3.01 0 4.32-2.63 5.26-5.13 5.54.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
      </svg>
    )
  }

  if (kind === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M20.45 2H3.55C2.7 2 2 2.68 2 3.51v16.98c0 .83.7 1.51 1.55 1.51h16.9c.85 0 1.55-.68 1.55-1.51V3.51C22 2.68 21.3 2 20.45 2ZM7.93 18.74H4.96V9.18h2.97v9.56ZM6.44 7.87a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.87h-2.97v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.78 1.21-1.78 2.46v4.73H9.47V9.18h2.85v1.31h.04a3.12 3.12 0 0 1 2.81-1.54c3.01 0 3.57 1.98 3.57 4.55v5.24Z" />
      </svg>
    )
  }

  return kind === 'whatsapp' ? (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.8 11.8a8.7 8.7 0 0 1-12.9 7.6L3 20.7l1.3-4.8A8.7 8.7 0 1 1 20.8 11.8Z" />
      <path d="M14.6 13.2c-.4-.2-.7.4-1 .7-.2.2-.4.2-.7 0-1.4-.7-2.2-1.5-2.8-2.7-.2-.3-.2-.5 0-.7.3-.4.6-.7.4-1.1l-.6-1.3c-.1-.3-.4-.4-.7-.4C8.5 7.7 8 8.4 8 9.1c0 2.5 3.3 5.9 5.9 6.5 1.1.3 2.2-.3 2.4-1.1.1-.3-.1-.5-.4-.7l-1.3-.6Z" fill="currentColor" stroke="none" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  )
}

function ContactAction({ label, href, kind }) {
  const content = <><ContactIcon kind={kind} />{label}</>
  const className = `contact-action ${kind}`
  return href
    ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{content}</a>
    : <span className={className} aria-disabled="true" title={`${label} details coming soon`}>{content}</span>
}

function Footer({ home }) {
  const number = (profile.whatsapp || '').replace(/\D/g, '')
  return (
    <footer className="footer" id="contact">
      <div className="container footer-inner">
        <div><h2>Let’s build something.</h2><p>Have a front-end role or a project in mind?</p></div>
        <div className="contact-links">
          <ContactAction kind="email" label="Email me" href={profile.email ? `mailto:${profile.email}` : ''} />
          <ContactAction kind="whatsapp" label="WhatsApp" href={number ? `https://wa.me/${number}` : ''} />
          {profile.github && <ContactAction kind="github" label="GitHub" href={profile.github} />}
          {profile.linkedin && <ContactAction kind="linkedin" label="LinkedIn" href={profile.linkedin} />}
        </div>
      </div>
      <div className="container footer-bottom"><span>{profile.name} · Built with React</span><a href="#top">{home ? 'Back to top' : 'Back to home'}</a></div>
    </footer>
  )
}

function Home() {
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="intro">
          <p className="eyebrow">Hi, I’m {profile.name}.</p>
          <h1 id="hero-title">{profile.headline.lead} <em>{profile.headline.accent}.</em></h1>
          <p className="hero-summary">{profile.introduction}</p>
          <div className="actions"><a className="button primary" href="#work">Explore my work</a></div>
        </div>
        <div className="hero-art">
          <img src={desk} alt="" width="900" height="600" fetchPriority="high" />
        </div>
      </section>
      <FeaturedProjects projects={projects} />
      <section className="container about" id="about" aria-labelledby="about-title">
        <div>
          <h2 id="about-title">A bit about me.</h2>
          <p>{profile.bio}</p>
        </div>
        <ul className="chips about-chips">{profile.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
      </section>
    </>
  )
}

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const listPage = hash === '#/projects'
  const projectPage = hash.startsWith('#/projects/')
  const project = projectPage
    ? projects.find((item) => encodeURIComponent(item.id) === hash.slice('#/projects/'.length))
    : null

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const title = listPage ? 'All projects' : projectPage ? project?.title || 'Project not found' : `${profile.headline.lead} ${profile.headline.accent}`
    document.title = `${profile.name} · ${title}`
    if (listPage || projectPage) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('page-title')?.focus({ preventScroll: true })
    } else if (hash && hash !== '#main') {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    }
  }, [hash, listPage, projectPage, project])

  return (
    <>
      <a className="skip" href="#main" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main')?.focus()
      }}>Skip to content</a>
      <header className="header" id="top">
        <div className="container topbar">
          <a className="brand" href="#top"><span className="brand-icon" aria-hidden="true">{'<>'}</span>{profile.name}</a>
          <nav aria-label="Main navigation">
            <a href="#/projects" aria-current={listPage ? 'page' : undefined}>Work</a>
            <a href="#about">About</a>
            {profile.resume && <a href={profile.resume} target="_blank" rel="noopener noreferrer" aria-label="View CV (opens in a new tab)">View CV</a>}
            <a href="#contact" className="contact-nav">Contact</a>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {listPage ? <ProjectList projects={projects} /> : projectPage ? <ProjectPage project={project} /> : <Home />}
      </main>
      <Footer home={!listPage && !projectPage} />
    </>
  )
}

createRoot(document.querySelector('#root')).render(<App />)

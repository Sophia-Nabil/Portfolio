import { useEffect, useState } from 'react'

const featuredLimit = 5
const slideInterval = 3000
const projectHref = (project) => `#/projects/${encodeURIComponent(project.id)}`

function imageUrl(path) {
  return /^(https?:\/\/|data:)/i.test(path)
    ? path
    : `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

function coverImage(project) {
  return project.image ? imageUrl(project.image) : ''
}

function ProjectCard({ project, featured = false }) {
  const image = coverImage(project)
  return (
    <article className={`card ${featured ? 'featured-card' : ''}`}>
      <div className="cover">
        {image && <img src={image} alt={project.imageAlt || ''} width="650" height="440" loading="lazy" />}
        {project.sample && <span className="sample">Sample concept</span>}
      </div>
      <div className="card-body">
        <p className="project-type">{project.platform} · {project.type}</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <a className="card-button" href={projectHref(project)} aria-label={`View case study for ${project.title}`}>View case study</a>
      </div>
    </article>
  )
}

export function FeaturedProjects({ projects }) {
  const slides = projects.filter((project) => project.featured !== false).slice(0, featuredLimit)
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const activeIndex = Math.min(index, Math.max(count - 1, 0))
  const rotating = count > 1 && !reducedMotion && !hovered && !focused

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    function respectPreference(event) {
      setReducedMotion(event.matches)
    }
    preference.addEventListener('change', respectPreference)
    return () => preference.removeEventListener('change', respectPreference)
  }, [])

  useEffect(() => {
    if (!rotating) return
    const timer = window.setTimeout(() => setIndex((activeIndex + 1) % count), slideInterval)
    return () => window.clearTimeout(timer)
  }, [activeIndex, count, rotating])

  function move(step) {
    setIndex((activeIndex + step + count) % count)
  }

  return (
    <section className="container work" id="work" aria-labelledby="work-title">
      <div className="section-intro">
        <h2 id="work-title">Selected work.</h2>
        {projects.length > 0 && <a className="button primary all-projects-link" href="#/projects">View all projects</a>}
        <p>Websites and storefronts, with the decisions behind each build.</p>
      </div>
      {count ? (
        <div aria-label="Featured projects" aria-roledescription="carousel" role="group">
          <div
            className={`slide-frame${count > 1 ? ' has-arrows' : ''}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
            }}
          >
            {count > 1 && (
              <button className="slide-arrow slide-arrow-prev" type="button" aria-label="Previous project" onClick={() => move(-1)}>
                <span aria-hidden="true" />
              </button>
            )}
            <div className="slide-stage">
              <div key={slides[activeIndex].id} className="slide" role="group" aria-roledescription="slide" aria-label={`${activeIndex + 1} of ${count}`}>
                <ProjectCard project={slides[activeIndex]} featured />
              </div>
            </div>
            {count > 1 && (
              <button className="slide-arrow slide-arrow-next" type="button" aria-label="Next project" onClick={() => move(1)}>
                <span aria-hidden="true" />
              </button>
            )}
          </div>
          {count > 1 && <p className="slide-position" aria-live={rotating ? 'off' : 'polite'}>{activeIndex + 1} / {count}</p>}
        </div>
      ) : <p className="empty-state">Projects will appear here when added.</p>}
    </section>
  )
}

export function ProjectList({ projects }) {
  return (
    <section className="container project-directory" aria-labelledby="page-title">
      <a className="text-link return-link" href="#work">Back to selected work</a>
      <h1 id="page-title" className="page-heading" tabIndex={-1}>All projects.</h1>
      <div className="cards">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      {!projects.length && <p className="empty-state">Projects will appear here when added.</p>}
    </section>
  )
}

export function ProjectPage({ project }) {
  if (!project) {
    return (
      <section className="container project-directory" aria-labelledby="page-title">
        <h1 id="page-title" className="page-heading" tabIndex={-1}>Project not found.</h1>
        <a className="text-link return-link" href="#/projects">View all projects</a>
      </section>
    )
  }

  const background = project.backgroundImage ? imageUrl(project.backgroundImage) : coverImage(project)
  const preview = project.previewUrl || project.liveUrl
  return (
    <article className="container project-page" aria-labelledby="page-title">
      <a className="text-link return-link" href="#/projects">Back to all projects</a>
      <header className="project-banner">
        {background && <img src={background} alt={project.backgroundImageAlt || project.imageAlt || ''} fetchPriority="high" />}
        <div className="project-banner-copy">
          <p className="project-banner-meta">{project.platform} · {project.type}{project.sample && ' · Sample concept'}</p>
          <h1 id="page-title" className="page-heading" tabIndex={-1}>{project.title}</h1>
          {project.summary && <p className="project-summary">{project.summary}</p>}
        </div>
      </header>
      <div className="project-details">
        <section aria-labelledby="project-about">
          <h2 id="project-about">About the project</h2>
          {(project.about || project.brief || project.summary) && <p>{project.about || project.brief || project.summary}</p>}
          {project.approach && (
            <>
              <h3>{project.sample ? 'Example approach' : 'My contribution'}</h3>
              <p>{project.approach}</p>
            </>
          )}
          {project.skills?.length > 0 && <ul className="chips">{project.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>}
        </section>
        <aside className="preview-panel" aria-labelledby="preview-title">
          <h2 id="preview-title">Website preview</h2>
          {preview
            ? <a className="button primary" href={preview} target="_blank" rel="noreferrer">Open project preview</a>
            : <p>Preview link unavailable.</p>}
        </aside>
      </div>
    </article>
  )
}

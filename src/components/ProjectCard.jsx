// ProjectCard.jsx — Reusable project card component
const ProjectCard = ({ project }) => {
  // Destructure all fields from the project object
  const { title, description, technology, semester, emoji, color, link } = project

  return (
    <article
      className="project-card"
      style={{ '--card-color': color, '--thumb-bg': `${color}22` }}
    >
      {/* Color accent strip at top */}
      <div
        className="project-card__accent"
        style={{ background: color }}
      />

      {/* Thumbnail area */}
      <div className="project-card__thumb">
        <span>{emoji}</span>
        <span className="project-card__semester">{semester}</span>
      </div>

      {/* Card body */}
      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__desc">{description}</p>

        {/* Technology tags — map() */}
        <div className="project-card__tech">
          {technology.map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__btn"
          >
            Klik Disini
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjectCard

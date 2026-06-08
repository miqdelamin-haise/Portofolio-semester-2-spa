// Project.jsx — Portfolio projects page with filter
import { useState } from 'react'
import { projectData } from '../../data/projectData.js'
import ProjectCard from '../ProjectCard.jsx'
import '../../styles/Project.css'

// Collect unique semesters for filter tabs
const allSemesters = ['Semua', ...new Set(projectData.map((p) => p.semester))]

const Project = () => {
  // State: which semester filter is active
  const [activeFilter, setActiveFilter] = useState('Semua')

  // filter() to show only matching projects
  const filtered = projectData.filter(
    (p) => activeFilter === 'Semua' || p.semester === activeFilter
  )

  return (
    <div className="project-page">
      <div className="project-page__inner">

        {/* Header */}
        <div className="project-page__header">
          <h1 className="section-title">Projects</h1>
          <p className="section-sub">
            Kumpulan project yang saya bangun selama belajar pemrograman web.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="project-page__filters">
          {allSemesters.map((sem) => (
            <button
              key={sem}
              className={`filter-btn ${activeFilter === sem ? 'filter-btn--active' : ''}`}
              onClick={() => setActiveFilter(sem)}
            >
              {sem}
            </button>
          ))}
        </div>

        {/* Project count */}
        <p className="project-count">
          Menampilkan {filtered.length} dari {projectData.length} project
        </p>

        {/* Project grid — map() over projectData */}
        <div className="project-grid">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default Project

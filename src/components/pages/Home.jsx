// Home.jsx — Landing page
import Hero from '../Hero.jsx'
import { profileData } from '../../data/profileData.js'
import '../../styles/Home.css'

// Tech stack list for the strip section
const techStack = ['ReactJS', 'JavaScript', 'HTML', 'CSS', 'Vite', 'Git', 'GitHub', 'Node.js']

// Key stats for highlight section
const highlights = [
  { icon: '💻', val: '10',  label: 'Projects Built'  },
  { icon: '📚', val: '2',   label: 'Semesters'        },
  { icon: '⚡', val: '100%', label: 'Passion Level'   },
  { icon: '🚀', val: '2025', label: 'Started Coding'  },
]

const Home = () => (
  <div>
    {/* Hero section */}
    <Hero />

    {/* Highlight stats strip */}
    <section className="home-highlights">
      <div className="home-highlights__inner">
        <div className="home-highlights__grid">
          {highlights.map((h) => (
            <div key={h.label} className="highlight-item">
              <div className="highlight-item__icon">{h.icon}</div>
              <div>
                <span className="highlight-item__val">{h.val}</span>
                <span className="highlight-item__label">{h.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Tech stack badges */}
    <section className="home-tech">
      <div className="home-tech__inner">
        <p className="home-tech__title">Tech Stack yang Dikuasai</p>
        <div className="home-tech__list">
          {techStack.map((tech) => (
            <span key={tech} className="home-tech__item">{tech}</span>
          ))}
        </div>
      </div>
    </section>
  </div>
)

export default Home

// About.jsx — Personal info, education, skills page
import { profileData } from '../../data/profileData.js'
import '../../styles/About.css'

const About = () => {
  const { name, status, school, major, intro, education, skills, email, github } = profileData

  return (
    <div className="about">
      <div className="about__inner">

        {/* Page header */}
        <div className="about__header">
          <h1 className="section-title">Tentang Saya</h1>
          <p className="section-sub">Kenali lebih dekat siapa saya dan apa yang saya bisa.</p>
        </div>

        {/* Profile card + details */}
        <div className="about__profile">

          {/* Left: sticky photo card */}
          <aside className="about__photo-card">
            <div className="about__avatar">👨‍💻</div>
            <h2 className="about__photo-name">{name}</h2>
            <p className="about__photo-status">{status}</p>

            <ul className="about__info-list">
              <li className="about__info-item">
                <span className="about__info-icon">🏫</span>
                <span>{school}</span>
              </li>
              <li className="about__info-item">
                <span className="about__info-icon">📚</span>
                <span>{major}</span>
              </li>
              <li className="about__info-item">
                <span className="about__info-icon">✉️</span>
                <span>{email}</span>
              </li>
              <li className="about__info-item">
                <span className="about__info-icon">🐙</span>
                <span>{github}</span>
              </li>
            </ul>
          </aside>

          {/* Right: bio + details */}
          <div className="about__details">
            <div>
              {/* ── BIO GLASS CARD ── */}
              <div className="bio-glass-card">
                <div className="bio-glass-card__header">
                  <span className="bio-glass-card__icon">👤</span>
                  <h2 className="bio-glass-card__title">BIO</h2>
                </div>
                <p className="bio-glass-card__text">
                  Saya adalah siswa SMK jurusan Rekayasa Perangkat Lunak yang memiliki
                  minat besar dalam pengembangan web modern dan teknologi digital.
                </p>
                <p className="bio-glass-card__text">
                  Saya senang mempelajari ReactJS, JavaScript, serta membangun
                  antarmuka yang responsif, menarik, dan mudah digunakan.
                </p>
                <p className="bio-glass-card__text">
                  Bagi saya, teknologi bukan hanya tentang menulis kode, tetapi juga
                  tentang menciptakan solusi yang bermanfaat bagi banyak orang.
                </p>
              </div>

              {/* ── THREE INFO CARDS ── */}
              <div className="bio-cards-grid">

                {/* Card 1 — Education */}
                <div className="bio-info-card">
                  <div className="bio-info-card__icon-glow">
                    <span>🎓</span>
                  </div>
                  <h3 className="bio-info-card__title">Education</h3>
                  <div className="bio-info-card__content">
                    <p>SMA IT HSIBS Sukabumi</p>
                    <p>Fokus pada pengembangan web dan teknologi modern.</p>
                  </div>
                </div>

                {/* Card 2 — Focus */}
                <div className="bio-info-card">
                  <div className="bio-info-card__icon-glow">
                    <span>🎯</span>
                  </div>
                  <h3 className="bio-info-card__title">Focus</h3>
                  <ul className="bio-info-card__list">
                    <li>Frontend Development</li>
                    <li>ReactJS</li>
                    <li>JavaScript</li>
                    <li>UI/UX Design</li>
                    <li>Responsive Website</li>
                  </ul>
                </div>

                {/* Card 3 — Goal */}
                <div className="bio-info-card">
                  <div className="bio-info-card__icon-glow">
                    <span>🚀</span>
                  </div>
                  <h3 className="bio-info-card__title">Goal</h3>
                  <div className="bio-info-card__content">
                    <p>
                      Menjadi Full Stack Developer profesional dan membangun produk
                      digital yang memberikan manfaat bagi masyarakat.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Education section */}
        <div className="about__education">
          <p className="about__section-label">Riwayat Pendidikan</p>
          <ul className="education-list">
            {/* map() over education array */}
            {education.map((edu) => (
              <li key={edu.id} className="education-item">
                <div className="education-item__icon">{edu.icon}</div>
                <div>
                  <div className="education-item__level">{edu.level}</div>
                  <div className="education-item__name">{edu.name}</div>
                  <div className="education-item__year">{edu.year}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills section */}
        <div className="about__skills">
          <p className="about__section-label">Keahlian</p>
          <div className="skills-grid">
            {/* map() over skills array */}
            {skills.map((skill) => (
              <div key={skill.name} className="skill-card">
                <div className="skill-card__top">
                  <span className="skill-card__name">
                    <span className="skill-card__icon">{skill.icon}</span>
                    {skill.name}
                  </span>
                  <span className="skill-card__pct">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-bar__fill"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default About

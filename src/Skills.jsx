import './Skills.css'

const groups = [
  {
    icon: '</>', titles: ['Développement frontend', 'Frontend development'],
    descriptions: ['Interfaces web réactives et accessibles.', 'Responsive, accessible web interfaces.'],
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Angular']
  },
  {
    icon: '{ }', titles: ['Développement backend', 'Backend development'],
    descriptions: ['Logique métier et applications serveur.', 'Business logic and server-side applications.'],
    items: ['C#', 'ASP.NET Core', 'Java', 'Spring Boot', 'Python', 'FastAPI', 'Entity Framework Core', 'Thymeleaf']
  },
  {
    icon: 'Kt', titles: ['Développement mobile', 'Mobile development'],
    descriptions: ['Applications Android et architecture applicative.', 'Android applications and app architecture.'],
    items: ['Kotlin', 'Android', 'XML', 'MVP', 'Coroutines']
  },
  {
    icon: 'DB', titles: ['Bases de données', 'Databases'],
    descriptions: ['Modélisation, persistance et requêtes SQL.', 'Data modelling, persistence and SQL queries.'],
    items: ['SQL Server', 'PostgreSQL', 'MySQL', 'MariaDB', 'SQLite']
  },
  {
    icon: '↔', titles: ['API et temps réel', 'APIs and real time'],
    descriptions: ['Échanges de données et communication client-serveur.', 'Data exchange and client-server communication.'],
    items: ['API REST', 'SignalR', 'Swagger', 'OpenAPI']
  },
  {
    icon: '✓', titles: ['Outils et tests', 'Tools and testing'],
    descriptions: ['Travail en équipe, automatisation et qualité du code.', 'Teamwork, automation and code quality.'],
    items: ['Git', 'GitHub', 'GitLab', 'Docker', 'CI/CD', 'JUnit', 'Pytest']
  },
  {
    icon: '⌘', titles: ['Autres technologies', 'Other technologies'],
    descriptions: ['Exploration du jeu vidéo et des objets connectés.', 'Exploring game development and connected devices.'],
    items: ['Unity', 'Raspberry Pi', 'IoT']
  }
]

export default function Skills({en}) {
  const i = en ? 1 : 0
  return (
    <section id="competences" aria-labelledby="skills-title">
      <div className="skills-heading">
        <div>
          <small>{en ? 'My technical toolkit' : 'Mon univers technique'}</small>
          <h2 id="skills-title">{en ? 'Technical skills.' : 'Compétences techniques.'}</h2>
        </div>
      </div>
      <div className="skills-grid">
        {groups.map((group, n) => (
          <article key={group.titles[0]} className="skill-card">
            <div className="skill-card-top">
              <span className="skill-icon" aria-hidden="true">{group.icon}</span>
              <span className="skill-number" aria-hidden="true">{String(n+1).padStart(2, '0')}</span>
            </div>
            <h3>{group.titles[i]}</h3>
            <p>{group.descriptions[i]}</p>
            <ul className="skill-tags" aria-label={group.titles[i]}>
              {group.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

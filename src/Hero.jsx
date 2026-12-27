import './Hero.css'

export default function Hero({ en }) {
  return (
    <section id="accueil">
      <div>
        <span className="status">
          {en
            ? "Available for an internship • March 2027"
            : "Disponible pour un stage • mars 2027"}
        </span>

        <small>
          Montréal, Québec · {en
            ? "Computer science student"
            : "Étudiante en informatique"}
        </small>

        <h1>
          Doha <span>Hajji.</span>
        </h1>

        <h2>
          {en
            ? "Software Developer | Web & Mobile"
            : "Développeuse logiciel | Web & Mobile"}
        </h2>

        <p>
          {en
            ? "Computer science student passionate about software development, applications and video games. Curious and versatile, I enjoy turning ideas into interactive projects, from design to deployment. From web and mobile development to artificial intelligence, I am always eager to learn, embrace new challenges and create innovative solutions."
            : "Étudiante en informatique, passionnée par le développement logiciel, la création d’applications et de jeux vidéo. Curieuse et polyvalente, j’aime transformer des idées en projets interactifs, de la conception au déploiement. Du développement web et mobile à l’intelligence artificielle, je cherche constamment à apprendre, à relever de nouveaux défis et à créer des solutions innovantes."}
        </p>

        <div className="actions">
          <a className="btn primary" href="#projets">
            {en ? "Explore my projects" : "Découvrir mes projets"}
          </a>

          <a className="btn" href="#contact">
            {en ? "Contact me" : "Me contacter"}
          </a>
        </div>

        <a
          className="github"
          href="https://github.com/do24h"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 1a11 11 0 0 0-3.5 21.4v-2.7c-3.4.8-4-1.5-4-1.5-.6-1.3-1.8-1.5-1.4-2 .9-.4 2 .6 2.5 1.3.8 1.1 2.2.8 3 .5.1-.8.4-1.3.8-1.6C5 16 3 13 5 8.7c-.3-1-.2-2 .1-3 1.6 0 3.2 1 3.5 1.2a12 12 0 0 1 6.8 0C16 6.5 17.5 5.7 19 5.7c.3 1 .4 2 .1 3 2 4.3 0 7.3-4.5 7.7.8.7.9 1.7.9 2.7v3.3A11 11 0 0 0 12 1Z" />
          </svg>

          GitHub / do24h
        </a>
      </div>

      <div className="art" aria-hidden="true">
        <div className="editor">
          <div>
            <span>
              ● <i>●</i> <em>●</em>
            </span>
            doha.ts
          </div>

          <pre>
            {'// Build with purpose.\n'}
            <span>const</span> doha = {'{\n  '}
            role: <em>'Developer'</em>,{'\n  '}
            focus: <em>'Full Stack'</em>,{'\n  '}
            curious: <span>true</span>,
            {'\n  '}
            creative: <span>true</span>
            {'\n};\n\n'}
            <span>export default</span> doha;
          </pre>
        </div>

        <b className="stack">Full Stack</b>
        <b className="api">Web & Mobile</b>

        <div className="phone">
          DH

          <strong>
            {en ? "Build." : "Créer."}
          </strong>

          <div>
            {[55, 32, 65, 58, 85, 72].map(n => (
              <i key={n} style={{ height: n + '%' }} />
            ))}
          </div>
        </div>

        <div className="caption">
          01
          <span>
            {en
              ? "FROM CODE TO EXPERIENCE"
              : "DU CODE À L’EXPÉRIENCE"}
          </span>
        </div>
      </div>
    </section>
  )
}
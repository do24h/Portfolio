import { useState, useEffect, useRef } from 'react'
import Projects from './Projects'
import Hero from './Hero'
import Navbar from './Navbar'
import Skills from './Skills'

function CursorEffect() {
  const cursor = useRef(null)

  useEffect(() => {
    const move = (e) => {
      const el = cursor.current
      if (!el) return
      el.style.left = e.clientX + 'px'
      el.style.top = e.clientY + 'px'
      el.style.opacity = e.pointerType === 'mouse' && !e.target.closest?.('#projets') ? '1' : '0'
    }
    const hide = () => {
      if (cursor.current) cursor.current.style.opacity = '0'
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('blur', hide)
    document.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', hide)
      document.removeEventListener('pointerleave', hide)
    }
  }, [])

  return <div ref={cursor} className="cursor-glow" aria-hidden="true" />
}

export default function App() {
  const [en, setEn] = useState(() => localStorage.language === 'en')
  return <>
    <CursorEffect />
    <Navbar en={en} setEn={setEn}/>
    <main className="wrap">
      <Hero en={en}/>
      <Projects en={en}/>
      <section id="apropos">
        <small>{en ? 'Who I am' : 'Mon parcours'}</small>
        <h2>{en ? 'About me.' : 'À propos de moi.'}</h2>
        <p className="about-text">
          {en
            ? 'I am a computer science student at Cégep de Rosemont in Montréal. I enjoy designing web and mobile applications, solving technical problems and collaborating on meaningful projects. I am looking for an internship starting in March 2027.'
            : 'Étudiante en informatique au Cégep de Rosemont à Montréal, j’aime concevoir des applications web et mobiles, résoudre des défis techniques et collaborer sur des projets concrets. Je recherche un stage dès mars 2027.'}
        </p>
        <div className="education-card">
          <small>{en ? 'Education' : 'Formation'}</small>
          <h3>{en ? 'DEC — Computer Science Technology' : 'DEC — Techniques de l’informatique'}</h3>
          <p>Cégep de Rosemont · Montréal</p>
          <p>{en ? 'Web and mobile application development' : 'Développement d’applications web et mobiles'}</p>
        </div>
      </section>
      <Skills en={en}/>
      <section id="contact">
        <h2>Contact.</h2>
        <div className="contact-card">
          <div>
            <h3>{en ? 'Let’s build what’s next.' : 'Construisons la suite ensemble.'}</h3>
            <p>{en ? 'An idea, a challenge or an internship opportunity? I’d love to hear from you.' : 'Une idée, un défi ou une opportunité de stage ? J’aimerais en discuter avec vous.'}</p>
          </div>
          <div className="contact-links">
            <a className="btn primary" href="mailto:dohahajji15@gmail.com">dohahajji15@gmail.com</a>
            <a className="btn" href="https://ca.linkedin.com/in/doha-hajji-0510a02ba" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn" href="https://github.com/do24h" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer">
      <h3>DOHA HAJJI</h3>
      <p>© {new Date().getFullYear()} Doha Hajji</p>
      <div className="footer-links">
        <a href="https://github.com/do24h" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://ca.linkedin.com/in/doha-hajji-0510a02ba" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:dohahajji15@gmail.com">Email</a>
      </div>
    </footer>
  </>
}
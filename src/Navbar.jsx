import { useEffect, useRef, useState } from 'react'
import './Navbar.css'

const links = [
  ['accueil','Accueil','Home'], ['projets','Projets','Projects'],
  ['apropos','À propos','About'], ['competences','Compétences','Skills'],
  ['contact','Contact','Contact']
]

export default function Navbar({en, setEn}) {
  const [dark,setDark] = useState(() => localStorage.theme === 'dark')
  const [open,setOpen] = useState(false)
  const [active,setActive] = useState('accueil')
  const toggle = useRef(null)

  useEffect(() => {
    document.documentElement.lang = en ? 'en' : 'fr'
    document.documentElement.dataset.theme = localStorage.theme = dark ? 'dark' : 'light'
    localStorage.language = en ? 'en' : 'fr'
  },[dark,en])

  useEffect(() => {
    function track() {
      const current = links.filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= 150)
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(bottom && window.scrollY > 0 ? 'contact' : current.at(-1)?.[0] || 'accueil')
    }
    track()
    window.addEventListener('scroll',track)
    window.addEventListener('resize',track)
    return () => {
      window.removeEventListener('scroll',track)
      window.removeEventListener('resize',track)
    }
  },[])

  return <header onKeyDown={e => {
    if(open && e.key === 'Escape') { setOpen(false); toggle.current.focus() }
  }} onBlur={e => { if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
    <div className="wrap bar">
      <a href="#accueil" className="brand" onClick={()=>setOpen(false)}>
<span className="logo">DH</span>
      </a>
      <button className="menu" ref={toggle} aria-controls="links" aria-expanded={open}
        onClick={()=>setOpen(!open)}>{open ? '×' : 'Menu'}</button>
      <nav id="links" className={open?'open':''} aria-label={en?'Main navigation':'Navigation principale'}>
        {links.map(([id,fr,english])=><a key={id} href={'#'+id}
          aria-current={active===id?'location':undefined}
          onClick={()=>setOpen(false)}>{en?english:fr}</a>)}
      </nav>
      <div className="tools">
        <button aria-label={en?'Dark mode':'Mode sombre'} aria-pressed={dark} onClick={()=>setDark(!dark)}>
          {dark?'☀':<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 13a9 9 0 1 1-10-10 9 9 0 0 0 10 10Z"/></svg>}
        </button>
        <button onClick={()=>setEn(!en)}>{en?'FR':'EN'}</button>
      </div>
    </div>
  </header>
}

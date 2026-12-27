import { useState } from 'react'
import Hero from './Hero'
import Navbar from './Navbar'

export default function App() {
  const [en,setEn] = useState(() => localStorage.language === 'en')
  return <>
    <Navbar en={en} setEn={setEn}/>
    <main className="wrap">
      <Hero en={en}/>
      <section id="projets"><h2>{en?'Projects':'Projets'}</h2></section>
      <section id="apropos"><h2>{en?'About':'À propos'}</h2></section>
      <section id="competences"><h2>{en?'Skills':'Compétences'}</h2></section>
      <section id="contact"><h2>Contact</h2></section>
    </main>
  </>
}

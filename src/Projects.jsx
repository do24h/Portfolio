import manara from './manara.png'
import videGrenier from './vide-grenier.png'
import tempo from './tempo.png'
import getfit from './getfit.png'
import sleeptrack from './sleeptrack.png'
import church from './cyberslash.png'
import {useState,useRef,useEffect} from 'react'
import './Projects.css'

const projects = [
  {
    name:'Sleeptrack', type:'Web', tech:['React','ASP.NET Core','SignalR','SQL','Docker'],
    label:['Application web · Projet d’équipe','Web app · Team project'],
    summary:['Une application de suivi du sommeil qui réunit journal de nuits, statistiques, scores en temps réel et rapports.','A sleep tracker with a nightly log, statistics, live scores and reports.'],
  },
  {
    name:'Vide Grenier',type:'Mobile',tech:['Kotlin','Android','MVP','Coroutines','GitLab CI'],
    label:['Application Android · Projet d’équipe','Android app · Team project'],
    summary:['Une application de vente d’occasion pour parcourir les annonces, gérer son panier et suivre ses commandes.','A secondhand marketplace for browsing listings, managing a cart and tracking orders.'],
  },

  {
    name:'CyberSlash', type:'Jeux', repo:'CyberSlash', tech:['Unity 6','C#','2D','3D'],
    label:['Jeu vidéo · Projet d’équipe','Video game · Team project'],
    summary:['Kaito traverse une ville cyberpunk en 2D avant de tenter une évasion en 3D.','Kaito crosses a cyberpunk city in 2D before attempting a 3D escape.'],
  },
  {
    name:'GetFit', type:'Mobile', repo:'GetFit', tech:['Android','Kotlin','SQLite'],
    label:['Application Android · Projet d’équipe','Android app · Team project'],
    summary:['GetFit crée un calendrier de séances selon l’objectif choisi et permet de suivre sa progression.','GetFit creates a workout schedule based on a fitness goal and tracks progress.'],
    feature:['Un minuteur ou un compteur de répétitions accompagne chaque exercice.','A timer or rep counter guides each exercise.'],
  },
  {
    name:'Tempo', type:'Mobile', repo:'Tempo', tech:['Kotlin','Android','XML','MVP','SharedPreferences'],
    label:['Application Android · Organisation','Android app · Productivity'],
    summary:['Tempo permet de classer les tâches par catégorie et priorité pour organiser sa journée.','Tempo organizes daily tasks by category and priority.'],
    feature:['Les filtres permettent de retrouver les tâches à faire ou déjà terminées.','Filters separate pending tasks from completed ones.'],
  },
  {
    name:'Manara-CRM', type:'Web', repo:'Manara-CRM', tech:['Java 17','Spring Boot','Thymeleaf','MySQL'],
    label:['Application web · Projet d’équipe','Web app · Team project'],
    summary:['Un espace où les parents peuvent suivre les inscriptions de leurs enfants aux activités et consulter leurs messages.','A portal where parents track activity registrations for their children and read messages.'],
    feature:['Le calendrier affiche les inscriptions acceptées, en attente ou refusées.','The calendar shows accepted, pending and declined registrations.'],
  }
]

function Tags({items}){
  return <div className="tags">{items.map(item=><span key={item}>{item}</span>)}</div>
}

function Preview({project,en}){
  const t = (fr, english) => en ? english : fr
  return <div className={'preview '+(project.repo || project.type)} role="img" aria-label={(en?"Illustration of ":"Illustration de ")+project.name}>
    <strong>{project.name}.</strong>
    <span className="mock-label">{en?'Illustration':'Illustration du projet'}</span>
    <div className="cart">‹　{en?'My cart':'Mon panier'}<p>✦　{en?'Lamp':'Lampe'}　 $20</p><p>▥　{en?'Books':'Livres'}　 $12</p>Total　 $32</div>
  </div>
}

const shots = {'Vide Grenier':videGrenier, Sleeptrack:sleeptrack, 'Manara-CRM':manara, Tempo:tempo, GetFit:getfit, CyberSlash:church}

function Carousel({items,en}) {
  const [index,setIndex] = useState(0)
  const [drag,setDrag] = useState(0)
  const start = useRef(null)
  const swiped = useRef(false)
  const dialog = useRef(null)
  const t = (fr,english) => en ? english : fr
  const count = items.length
  const p = items[index]
  const i = Number(en)
  const zoom = useRef(null)
  const stage = useRef(null)
  const caption = ({
    Sleeptrack:t('Accueil web','Web home page'),
    'Manara-CRM':t('Accueil web','Web home page'),
    'Vide Grenier':t('Catalogue des articles','Item catalogue'),
    GetFit:t('Mes programmes','My programs'),
    Tempo:t('Mes tâches','My tasks'),
    CyberSlash:t('Niveau 2D — L’église','2D level — The church')
  })[p.name] || t('Illustration','Illustration')
  function browse(step) {
    dialog.current.scrollTop=0
    move(step)
  }
  const move = step => setIndex(n => (n+step+count)%count)
  const number = n => String(n).padStart(2,'0')

  function pointerDown(e) {
    if(count < 2 || !e.isPrimary || e.button !== 0) return
    swiped.current = false
    start.current = e.clientX
    e.target.setPointerCapture(e.pointerId)
  }
  function pointerUp(e) {
    if(start.current === null) return
    const dx = e.clientX-start.current
    start.current = null
    setDrag(0)
    if(Math.abs(dx)>36) {
      swiped.current = true
      move(dx<0 ? 1 : -1)
    }
  }
  function keys(e) {
    if(count < 2 || !['ArrowRight','ArrowLeft'].includes(e.key)) return
    e.preventDefault()
    move(e.key==='ArrowRight'?1:-1)
    e.currentTarget.focus({preventScroll:true})
  }
  return <>
    <div className="showcase" role="region" aria-roledescription={t('carrousel','carousel')}
      aria-label={t('Projets','Projects')} tabIndex={0} onKeyDown={keys}>
      <div ref={stage} className="stage" style={{'--drag':drag+'px'}}
        onPointerDown={pointerDown}
        onPointerMove={e=>{if(start.current!==null) setDrag(Math.max(-100,Math.min(100,e.clientX-start.current)))}}
        onPointerCancel={()=>{start.current=null; setDrag(0)}}
        onPointerUp={pointerUp}>
        {items.map((item,n)=>{
          let pos=(n-index+count)%count
          if(pos>count/2) pos-=count
          if(count===2) pos=n-index
          const active=pos===0
          return <button key={item.name} className="slide" data-pos={pos}
            disabled={Math.abs(pos)>1} aria-hidden={Math.abs(pos)>1}
            style={{'--side':Math.sign(pos)}}
            aria-label={(active?t('Explorer ','Explore '):t('Afficher ','Show '))+item.name}
            aria-haspopup={active?'dialog':undefined}
            onClick={e=>{if(!swiped.current || !e.detail) active ? (dialog.current.showModal(), dialog.current.scrollTop=0) : setIndex(n)}}>
            <span className="category">{item.label[i]}</span>
            <span className="open" aria-hidden="true">↗</span>
            <span className={'visual '+(item.type==='Mobile'?'portrait':'')}>
              {shots[item.name]?<img draggable="false" src={shots[item.name]} alt=""/>:
                <span className="shop"><svg width="72" height="72" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                  <path d="M10 15h28l3 28H7zM17 20V11a7 7 0 0 1 14 0v9M18 28q6 9 12 0"/>
                </svg>Vide Grenier</span>}
            </span>
            <span className="project-title">{item.name}</span>
            <span className="summary">{item.summary[i]}</span>
          </button>
        })}
      </div>
      {count>1 && <div className="controls">
        <span className="hint">↔　{t('Glisser pour explorer','Drag to explore')}</span>
        <div className="steps">
          <button aria-label={t('Projet précédent','Previous project')} onClick={()=>move(-1)}>←</button>
          {items.map((item,n)=><button key={item.name} className="step"
            aria-current={index===n?'true':undefined} aria-label={t('Aller à ','Go to ')+item.name}
            onClick={()=>setIndex(n)}/>)}
          <button aria-label={t('Projet suivant','Next project')} onClick={()=>move(1)}>→</button>
        </div>
        <span className="position" aria-live="polite" aria-atomic="true"><span className="sr">{p.name} </span><b>{number(index+1)}</b> / {number(count)}</span>
      </div>}
    </div>
    <dialog className="project-reader" ref={dialog} aria-labelledby="project-name"
      onKeyDown={e=>{
        if (count>1 && ['ArrowLeft','ArrowRight'].includes(e.key)) {
          e.preventDefault()
          browse(e.key==='ArrowRight'?1:-1)
        }
      }}
      onClose={()=>stage.current?.querySelector('[data-pos="0"]')?.focus({preventScroll:true})}>
      <div className="reader-bar">
        <button className="reader-close" onClick={()=>dialog.current.close()}>
          <span aria-hidden="true">×</span> {t('Fermer','Close')}
        </button>
        <span className="reader-count" aria-live="polite">
          <span className="sr">{p.name} </span>{number(index+1)} / {number(count)}
        </span>
        {count>1 && <>
          <button className="reader-arrow" aria-label={t('Projet précédent','Previous project')} onClick={()=>browse(-1)}>←</button>
          <button className="reader-arrow" aria-label={t('Projet suivant','Next project')} onClick={()=>browse(1)}>→</button>
        </>}
      </div>
      <div className="reader-body" key={p.name}>
        {shots[p.name] ?
          <button className={'reader-media '+(p.type==='Mobile'?'reader-phone':'')}
            aria-label={t('Agrandir la capture de ','Enlarge screenshot of ')+p.name}
            onClick={()=>zoom.current.showModal()}>
            <span className="reader-caption">{caption}<span aria-hidden="true">⤢</span></span>
            <img src={shots[p.name]} alt={p.name+' — '+caption}/>
          </button> :
          <Preview project={p} en={en}/>}
        <div className="reader-copy">
          <small>{p.label[i]}</small>
          <h3 id="project-name">{p.name}</h3>
          <p>{p.summary[i]}</p>
          {p.feature && <p>{p.feature[i]}</p>}
          <Tags items={p.tech}/>
          {(p.repo||p.name==='Sleeptrack') &&
            <a href={'https://github.com/do24h/'+(p.repo||p.name)} target="_blank" rel="noopener noreferrer">
              {t('Voir le dépôt GitHub','View GitHub repository')}
              {!p.repo && t(' (accès requis)',' (access required)')} <span aria-hidden="true">↗</span>
            </a>}
        </div>
      </div>
    </dialog>
    <dialog ref={zoom} className="image-reader" aria-label={p.name+' — '+caption}
      onClick={()=>zoom.current.close()}>
      <div className="reader-bar">
        <strong>{p.name}</strong>
        <span>{caption}</span>
        <button className="reader-arrow" aria-label={t('Fermer le zoom','Close image')}>×</button>
      </div>
      {shots[p.name] && <img src={shots[p.name]} alt={p.name+' — '+caption}/>}
    </dialog>
  </>
}

function ProjectMotion() {
  const canvas = useRef(null)
  const cursor = useRef(null)

  useEffect(() => {
    const layer = canvas.current
    const section = layer.parentElement
    const ring = cursor.current
    const ctx = layer.getContext('2d')
    if (!ctx) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let w, h, frame, last = 0, visible = false
    let x = 0, y = 0, tx = 0, ty = 0, amount = 0, inside = false
    let icon = 0, prevX = 0, prevY = 0
    const symbols = ['JS', '⚛', 'C#', '</>', 'Kt', '{ }']
    function resize() {
      const ratio = Math.min(devicePixelRatio,1.5)
      w = layer.clientWidth
      h = layer.clientHeight
      layer.width = w*ratio
      layer.height = h*ratio
      ctx.setTransform(ratio,0,0,ratio,0,0)
    }
    function draw(time) {
      frame = requestAnimationFrame(draw)
      if (time-last < 30) return
      last = time
      x += (tx-x)*.24
      y += (ty-y)*.24
      amount += ((inside?1:0)-amount)*.15
      const t = time/3300
      ctx.clearRect(0,0,w,h)
      const color = getComputedStyle(layer).color
      ctx.strokeStyle = color
      ctx.lineWidth = .85
      if (amount>.01) {
        const glow = ctx.createRadialGradient(x,y,0,x,y,215)
        glow.addColorStop(0,color)
        glow.addColorStop(1,'transparent')
        ctx.fillStyle = glow
        ctx.globalAlpha = .2*amount
        ctx.fillRect(x-215,y-215,430,430)
      }
      for(let line = -16; line < h/13+15; line++) {
        const base = line*13
        const distance = (base-y)/155
        ctx.globalAlpha = .12 + .2*amount*Math.exp(-distance*distance)
        ctx.beginPath()
        for(let u = 0; u <= w+16; u+=16) {
          const v = u/w
          const wave = 78*Math.sin(5*v+base*.002+t*.5) + 42*Math.sin(8*v-t+base*.004)
          const py = base+wave
          const dx = (u-x)/175, dy = (py-y)/145
          const push = amount*Math.exp(-dx*dx-dy*dy)
          ctx.lineTo(u+dx*push*85,py+dy*push*124)
        }
        ctx.stroke()
      }
    }
    function leave() {
      inside = false
      ring.style.opacity = '0'
      section.style.removeProperty('--pitch')
      section.style.removeProperty('--yaw')
    }
    function follow(e) {
      if(reduced.matches || e.pointerType!=='mouse' || e.target.closest('dialog')) return leave()
      const rect = layer.getBoundingClientRect()
      tx = e.clientX-rect.left
      ty = e.clientY-rect.top
      if(!inside) { x=prevX=tx; y=prevY=ty }
      inside = true
      ring.style.opacity = '1'
      ring.style.transform = 'translate3d('+tx+'px,'+ty+'px,0)'
      const active = e.target.closest('.slide[data-pos="0"]')
      const bounds = active?.getBoundingClientRect()
      section.style.setProperty('--pitch', (active ? (0.5-(e.clientY-bounds.top)/bounds.height)*7 : 0)+'deg')
      section.style.setProperty('--yaw', (active ? ((e.clientX-bounds.left)/bounds.width-.5)*9 : 0)+'deg')
      if(Math.hypot(tx-prevX,ty-prevY)>82 && !e.buttons) {
        prevX=tx
        prevY=ty
        const tag = document.createElement('span')
        tag.textContent = symbols[icon++ % symbols.length]
        tag.className = 'code-spark'
        tag.style.left = tx+'px'
        tag.style.top = ty+'px'
        tag.style.rotate = (icon%2 ? 14 : -14)+'deg'
        ring.parentElement.append(tag)
        tag.addEventListener('animationend',()=>tag.remove(),{once:true})
      }
    }
    function sync() {
      cancelAnimationFrame(frame)
      leave()
      if(visible && !reduced.matches) frame=requestAnimationFrame(draw)
      else ctx.clearRect(0,0,w,h)
    }
    const size = new ResizeObserver(resize)
    const view = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
    resize()
    size.observe(layer)
    view.observe(section)
    section.addEventListener('pointermove',follow)
    section.addEventListener('pointerleave',leave)
    reduced.addEventListener('change',sync)
    window.addEventListener('scroll',leave,{passive:true})
    return ()=>{
      size.disconnect()
      view.disconnect()
      cancelAnimationFrame(frame)
      section.removeEventListener('pointermove',follow)
      section.removeEventListener('pointerleave',leave)
      reduced.removeEventListener('change',sync)
      window.removeEventListener('scroll',leave)
    }
  },[])
  return <>
    <canvas ref={canvas} className="project-waves" aria-hidden="true"/>
    <div className="pointer-trail" aria-hidden="true"><span ref={cursor} className="pointer-ring"/></div>
  </>
}

export default function Projects({en}){
  const [filter,setFilter]=useState('')
  const t=(fr,english)=>en?english:fr

  return (
    <section id="projets">
      <ProjectMotion/>
      <div className="heading">
        <div><small>{t('Mes réalisations','Selected work')}</small><h2>{t('Des projets concrets.','My projects.')}</h2></div>
      <a href="https://github.com/do24h">{t('Voir mon profil GitHub','View my GitHub profile')} ↗</a>
      </div>
      <div className="filters" role="group" aria-label={t("Filtrer les projets","Filter projects")}>{['', ...new Set(projects.map(project => project.type))].map(type=>
        <button key={type} className="filter" aria-pressed={filter===type} onClick={()=>setFilter(type)}>{type==='Jeux'?t('Jeux','Games'):type||t('Tous','All')}</button>)}</div>
      <Carousel key={filter} items={projects.filter(p=>!filter||p.type===filter)} en={en}/>
    </section>
  )
}
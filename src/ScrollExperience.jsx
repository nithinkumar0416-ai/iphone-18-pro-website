import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const FRAME_COUNT = 50
const framePath = (index) =>
  `/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`

function StaticExperience() {
  return (
    <main className="experience experience--static">
      <a className="skip-link" href="#static-main-content">Skip to main content</a>
      <header className="nav nav--static">
        <Link className="wordmark" to="/" aria-label="A18 Pro home">
          A18<span>PRO</span>
        </Link>
        <div className="nav-actions">
          <Link to="/guides">Community guides</Link>
          <Link to="/discover">Product details</Link>
        </div>
      </header>
      <section className="static-hero" id="static-main-content" tabIndex="-1">
        <img src={framePath(0)} alt="Illustrative iPhone product artwork" />
        <div>
          <p className="hero-kicker">Independent product showcase</p>
          <h1>Beyond Pro.</h1>
          <p>Explore product details and practical guides at your own pace.</p>
          <Link className="static-cta" to="/discover">
            Explore product details <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="static-stories" aria-label="More information">
        <article>
          <span className="story-eyebrow">01 / Make an informed choice</span>
          <h2>Compare what matters to you.</h2>
          <p>Review sourced specifications, costs and accessibility needs before choosing a device.</p>
        </article>
        <article>
          <span className="story-eyebrow">02 / Keep devices useful</span>
          <h2>Repair. Reuse. Recycle.</h2>
          <p>Find trusted repair, device handoff and recycling resources in the community guide.</p>
        </article>
        <Link className="static-cta" to="/guides">
          Open community guides <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  )
}

function StoryText({ children, eyebrow, align = 'left', progress, ranges }) {
  const opacity = useTransform(progress, ranges.opacity, [0, 1, 1, 0])
  const y = useTransform(progress, ranges.position, [28, 0, 0, -28])

  return (
    <motion.div
      className={`story-copy story-copy--${align}`}
      style={{ opacity, y }}
    >
      <span className="story-eyebrow">{eyebrow}</span>
      <h2>{children}</h2>
    </motion.div>
  )
}

export default function ScrollExperience() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion() ?? false
  const saveData =
    typeof navigator !== 'undefined' && Boolean(navigator.connection?.saveData)
  const useStaticExperience = reduceMotion || saveData
  const experienceRef = useRef(null)
  const canvasRef = useRef(null)
  const imagesRef = useRef([])
  const [loaded, setLoaded] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)

  const { scrollYProgress } = useScroll({
    target: experienceRef,
    offset: ['start start', 'end end'],
  })
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.35,
  })

  useEffect(() => {
    if (useStaticExperience) return

    let cancelled = false
    let completed = 0

    const loadFrame = (index) =>
      new Promise((resolve) => {
        const image = new Image()
        image.onload = () => resolve(image)
        image.onerror = () => resolve(null)
        image.src = framePath(index)
      })

    Promise.all(
      Array.from({ length: FRAME_COUNT }, (_, index) =>
        loadFrame(index).then((image) => {
          completed += 1
          if (!cancelled) setLoadProgress(completed / FRAME_COUNT)
          return image
        }),
      ),
    ).then((images) => {
      if (cancelled) return
      imagesRef.current = images.filter(Boolean)
      setLoaded(true)
    })

    return () => {
      cancelled = true
    }
  }, [useStaticExperience])

  const drawFrame = (frameIndex) => {
    const canvas = canvasRef.current
    const image = imagesRef.current[frameIndex]
    if (!canvas || !image) return

    const context = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = window.innerWidth
    const height = window.innerHeight

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
    }

    context.setTransform(dpr, 0, 0, dpr, 0, 0)
    context.clearRect(0, 0, width, height)
    context.fillStyle = '#050505'
    context.fillRect(0, 0, width, height)

    const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight)
    const drawWidth = image.naturalWidth * scale
    const drawHeight = image.naturalHeight * scale
    const x = (width - drawWidth) / 2
    const y = (height - drawHeight) / 2
    context.drawImage(image, x, y, drawWidth, drawHeight)
  }

  useEffect(() => {
    if (!loaded) return
    drawFrame(0)
  }, [loaded])

  useMotionValueEvent(progress, 'change', (latest) => {
    if (useStaticExperience || !loaded) return
    const index = Math.min(
      imagesRef.current.length - 1,
      Math.max(0, Math.round(latest * (imagesRef.current.length - 1))),
    )
    drawFrame(index)
  })

  useEffect(() => {
    if (useStaticExperience) return

    const handleResize = () => {
      if (!loaded) return
      const latest = scrollYProgress.get()
      drawFrame(
        Math.min(
          imagesRef.current.length - 1,
          Math.max(0, Math.round(latest * (imagesRef.current.length - 1))),
        ),
      )
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [loaded, scrollYProgress, useStaticExperience])

  const heroOpacity = useTransform(progress, [0, 0.15, 0.23], [1, 1, 0])
  const heroY = useTransform(progress, [0, 0.23], [0, -34])
  const ctaOpacity = useTransform(progress, [0.82, 0.90, 1], [0, 1, 1])
  const ctaY = useTransform(progress, [0.82, 0.92], [30, 0])

  if (useStaticExperience) return <StaticExperience />

  return (
    <main ref={experienceRef} className="experience">
      <a className="skip-link" href="#story-content">Skip to main content</a>
      {!loaded && (
        <div className="loader" aria-live="polite">
          <div className="loader-mark">A18</div>
          <div
            className="loader-track"
            role="progressbar"
            aria-label="Loading product animation"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={Math.round(loadProgress * 100)}
          >
            <motion.div
              className="loader-bar"
              animate={{ width: `${loadProgress * 100}%` }}
            />
          </div>
          <span>{Math.round(loadProgress * 100)}%</span>
        </div>
      )}

      <canvas ref={canvasRef} className="sequence-canvas" aria-hidden="true" />

      <header className="nav">
        <Link className="wordmark" to="/" aria-label="A18 home">
          A18<span>PRO</span>
        </Link>
        <div className="nav-actions">
          <span>Independent product showcase</span>
          <Link to="/guides" aria-label="Open community guides">Guides</Link>
          <Link to="/discover" aria-label="View product">
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </header>

      <div
        className="story-stage"
        id="story-content"
        aria-hidden={!loaded}
        tabIndex="-1"
      >
        <motion.section className="story-panel story-panel--hero" style={{ opacity: heroOpacity, y: heroY }}>
          <p className="hero-kicker">Meet A18 Pro</p>
          <h1>Beyond<br />Pro.</h1>
          <div className="hero-scroll">
            <span>Scroll to explore</span>
            <ArrowDown size={16} />
          </div>
        </motion.section>

        <section className="story-panel story-panel--one">
          <StoryText
            eyebrow="01 / Precision"
            align="left"
            progress={progress}
            ranges={{
              opacity: [0.22, 0.30, 0.42, 0.50],
              position: [0.22, 0.30, 0.42, 0.50],
            }}
          >
            Every detail,<br />engineered.
          </StoryText>
        </section>

        <section className="story-panel story-panel--two">
          <StoryText
            eyebrow="02 / Intelligence"
            align="right"
            progress={progress}
            ranges={{
              opacity: [0.50, 0.58, 0.70, 0.78],
              position: [0.50, 0.58, 0.70, 0.78],
            }}
          >
            Power inside.<br />Possibility everywhere.
          </StoryText>
        </section>

        <section className="story-panel story-panel--cta">
          <motion.div
            className="cta-copy"
            style={{ opacity: ctaOpacity, y: ctaY }}
          >
            <p>A18 Pro</p>
            <h2>Reimagined.<br />Restructured. Remarkable.</h2>
            <button type="button" onClick={() => navigate('/discover')}>
              Discover A18 Pro
              <ArrowUpRight size={18} />
            </button>
          </motion.div>
        </section>
      </div>
    </main>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const FRAME_COUNT = 50
const framePath = (index) =>
  `/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`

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
  }, [])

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
    if (!loaded) return
    const index = Math.min(
      imagesRef.current.length - 1,
      Math.max(0, Math.round(latest * (imagesRef.current.length - 1))),
    )
    drawFrame(index)
  })

  useEffect(() => {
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
  }, [loaded, scrollYProgress])

  const heroOpacity = useTransform(progress, [0, 0.15, 0.23], [1, 1, 0])
  const heroY = useTransform(progress, [0, 0.23], [0, -34])

  return (
    <main ref={experienceRef} className="experience">
      {!loaded && (
        <div className="loader" aria-live="polite">
          <div className="loader-mark">A18</div>
          <div className="loader-track">
            <motion.div
              className="loader-bar"
              animate={{ width: `${loadProgress * 100}%` }}
            />
          </div>
          <span>{Math.round(loadProgress * 100)}%</span>
        </div>
      )}

      <canvas ref={canvasRef} className="sequence-canvas" aria-label="A18 Pro product reveal" />

      <header className="nav">
        <a className="wordmark" href="#" aria-label="A18 home">
          A18<span>PRO</span>
        </a>
        <div className="nav-actions">
          <span>Designed for tomorrow</span>
          <button type="button" aria-label="View product">
            <ArrowUpRight size={17} />
          </button>
        </div>
      </header>

      <div className="story-stage" aria-hidden={!loaded}>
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
            style={{
              opacity: useTransform(progress, [0.82, 0.90, 1], [0, 1, 1]),
              y: useTransform(progress, [0.82, 0.92], [30, 0]),
            }}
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

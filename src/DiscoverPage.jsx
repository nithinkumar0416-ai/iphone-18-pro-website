import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowLeft,
  BatteryCharging,
  ChevronDown,
  Cpu,
  Camera,
  Maximize2,
  Radio,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import {
  colours,
  engineeringCallouts,
  featureSections,
  models,
  productReference,
  technicalSpecs,
} from './productData'
import './Discover.css'

gsap.registerPlugin(ScrollTrigger)

const buyIphone = () => {
  window.open(
    'https://www.apple.com/in/shop/buy-iphone/iphone-18-pro',
    '_blank',
    'noopener,noreferrer',
  )
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduce(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return reduce
}

function PhoneVisual({ model, colour, compact = false }) {
  return (
    <div
      className={`phone-visual ${compact ? 'phone-visual--compact' : ''}`}
      role="img"
      aria-label={`${model.name} in ${colour.name}`}
    >
      <div className="phone-side phone-side--left" />
      <div className="phone-device" style={{ '--phone-color': colour.hex }}>
        <div className="phone-camera">
          <span />
          <span />
          <span />
        </div>
        <div className="phone-logo">A18</div>
      </div>
      <div className="phone-side phone-side--right" />
    </div>
  )
}

function ModelSelector({ selected, onChange }) {
  return (
    <div className="model-selector" role="group" aria-label="Choose iPhone model">
      {Object.entries(models).map(([key, model]) => (
        <button
          type="button"
          key={key}
          className={selected === key ? 'is-active' : ''}
          onClick={() => onChange(key)}
          aria-pressed={selected === key}
        >
          <span>{model.shortName}</span>
          <small>{model.display}</small>
        </button>
      ))}
    </div>
  )
}

function ColourSelector({ selected, onChange }) {
  return (
    <div className="colour-selector" role="group" aria-label="Choose iPhone finish">
      {colours.map((colour) => (
        <button
          type="button"
          key={colour.name}
          className={selected.name === colour.name ? 'is-active' : ''}
          onClick={() => onChange(colour)}
          aria-label={colour.finish}
          aria-pressed={selected.name === colour.name}
        >
          <span style={{ background: colour.hex }} />
        </button>
      ))}
    </div>
  )
}

function StorageSelector({ options, selected, onChange }) {
  return (
    <div className="storage-control">
      <span>Storage</span>
      <div className="storage-selector" role="group" aria-label="Choose storage capacity">
        {options.map((capacity) => (
          <button
            type="button"
            key={capacity}
            className={selected === capacity ? 'is-active' : ''}
            onClick={() => onChange(capacity)}
            aria-pressed={selected === capacity}
          >
            {capacity}
          </button>
        ))}
      </div>
    </div>
  )
}

function FeatureIcon({ id }) {
  const icons = {
    design: <ShieldCheck />,
    display: <Maximize2 />,
    camera: <Camera />,
    chip: <Cpu />,
    intelligence: <Sparkles />,
    battery: <BatteryCharging />,
  }
  return icons[id] || <Radio />
}

export default function DiscoverPage() {
  const pageRef = useRef(null)
  const introRef = useRef(null)
  const engineeringRef = useRef(null)
  const calloutRefs = useRef([])
  const reduceMotion = useReducedMotion()
  const [modelKey, setModelKey] = useState('pro')
  const [colour, setColour] = useState(colours[0])
  const [storage, setStorage] = useState(models.pro.capacity[0])
  const [activeFeature, setActiveFeature] = useState(featureSections[0].id)
  const [openSpec, setOpenSpec] = useState(0)
  const [isOpeningStore, setIsOpeningStore] = useState(false)
  const [activeCallout, setActiveCallout] = useState(0)
  const [videoProgress, setVideoProgress] = useState(0)

  const model = models[modelKey]

  const handleBuyIphone = () => {
    buyIphone()
    setIsOpeningStore(true)
    window.setTimeout(() => setIsOpeningStore(false), 700)
  }

  useEffect(() => {
    window.scrollTo(0, 0)

    const context = gsap.context(() => {
      if (!reduceMotion) {
        gsap.to(introRef.current, {
          scaleY: 0,
          transformOrigin: 'top',
          duration: 1,
          ease: 'power4.inOut',
        })

        gsap.utils.toArray('.discover-reveal').forEach((element) => {
          gsap.fromTo(
            element,
            { y: 56, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 88%',
              },
            },
          )
        })

        gsap.to('.discover-hero-device', {
          y: -80,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.discover-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })

        const engineeringTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: engineeringRef.current,
            start: 'top 88%',
            end: 'bottom 12%',
            scrub: 1,
          },
        })

        engineeringTimeline
          .fromTo(
            '.engineering-heading',
            { autoAlpha: 0, y: 34 },
            { autoAlpha: 1, y: 0, duration: 0.3, ease: 'none' },
          )
          .fromTo(
            '.engineering-video-shell',
            { autoAlpha: 0, scale: 0.94 },
            { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'none' },
            0.06,
          )
          .fromTo(
            '.engineering-timeline',
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.25, ease: 'none' },
            0.16,
          )
          .to(
            '.engineering-heading, .engineering-video-shell, .engineering-timeline',
            { autoAlpha: 0, y: -28, duration: 0.22, ease: 'none' },
            0.78,
          )
      }
    }, pageRef)

    return () => context.revert()
  }, [reduceMotion])

  useEffect(() => {
    calloutRefs.current.forEach((element, index) => {
      if (!element) return
      const isVisible = reduceMotion || index === activeCallout
      gsap.to(element, {
        autoAlpha: isVisible ? 1 : 0,
        y: isVisible ? 0 : 10,
        duration: reduceMotion ? 0 : 0.45,
        ease: 'power3.out',
        overwrite: true,
      })
    })
  }, [activeCallout, reduceMotion])

  const handleEngineeringTimeUpdate = (event) => {
    const video = event.currentTarget
    if (!Number.isFinite(video.duration) || video.duration <= 0) return

    const progress = video.currentTime / video.duration
    setVideoProgress(progress)
    setActiveCallout(
      Math.min(
        engineeringCallouts.length - 1,
        Math.floor(progress * engineeringCallouts.length),
      ),
    )
  }

  const scrollToFeature = (id) => {
    setActiveFeature(id)
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <main className="discover" ref={pageRef}>
      <a className="skip-link" href="#overview">Skip to main content</a>
      <div className="discover-transition" ref={introRef} aria-hidden="true" />

      <nav className="discover-nav" aria-label="Discover iPhone 18 Pro">
        <Link className="discover-wordmark" to="/" aria-label="Back to homepage">
          <ArrowLeft size={16} />
          <span>iPhone 18 Pro</span>
        </Link>
        <div className="discover-nav-links">
          <button type="button" onClick={() => scrollToFeature('overview')}>Overview</button>
          {featureSections.map((feature) => (
            <button
              type="button"
              key={feature.id}
              className={activeFeature === feature.id ? 'is-active' : ''}
              onClick={() => scrollToFeature(feature.id)}
            >
              {feature.eyebrow}
            </button>
          ))}
          <button
            type="button"
            className={activeFeature === 'engineering' ? 'is-active' : ''}
            onClick={() => scrollToFeature('engineering')}
          >
            Engineering
          </button>
        </div>
        <Link className="discover-guides-link" to="/guides">Guides</Link>
        <button className="discover-buy" type="button" onClick={handleBuyIphone}>Buy</button>
      </nav>

      <section className="discover-hero" id="overview">
        <div className="discover-hero-copy discover-reveal">
          <p>iPhone 18 Pro</p>
          <h1>Pro further.</h1>
          <span className="discover-credibility">
            Independent guide · Illustrative visuals · Specifications linked to Apple
          </span>
        </div>
        <div className="discover-hero-device discover-reveal">
          <PhoneVisual model={model} colour={colour} />
        </div>
        <div className="discover-hero-meta discover-reveal">
          <span>48MP Pro Fusion</span>
          <span>A20 Pro</span>
          <span>{model.videoPlayback} video playback</span>
        </div>
      </section>

      <section
        className="product-selector discover-reveal"
        id="configuration"
        aria-label="Configure iPhone 18 Pro"
      >
        <div className="selector-copy">
          <p>Choose your iPhone 18 Pro</p>
          <h2>{model.name}</h2>
          <span>{model.resolution} resolution · {model.weight}</span>
        </div>
        <ModelSelector selected={modelKey} onChange={setModelKey} />
        <div className="finish-control">
          <div>
            <span>Finish</span>
            <strong>{colour.name}</strong>
          </div>
          <ColourSelector selected={colour} onChange={setColour} />
        </div>
        <StorageSelector
          options={model.capacity}
          selected={storage}
          onChange={setStorage}
        />
      </section>

      <section className="film-section" aria-label="iPhone 18 Pro film">
        <video
          src="/videos/iphone-18-pro.mp4"
          muted
          controls
          loop
          playsInline
          preload="none"
          poster="/Gemini_Generated_Image_19cb62f9881e8c0c.png"
          aria-label="Product film; use the video controls to play"
        />
        <div className="film-caption discover-reveal">
          <p>See it in motion</p>
          <h2>Performance.<br />Captured.</h2>
        </div>
      </section>

      <section
        className="engineering-section"
        id="engineering"
        ref={engineeringRef}
        aria-labelledby="engineering-title"
      >
        <div className="engineering-light engineering-light--one" aria-hidden="true" />
        <div className="engineering-light engineering-light--two" aria-hidden="true" />
        <div className="engineering-content">
          <header className="engineering-heading">
            <p>Precision, from the inside out</p>
            <h2 id="engineering-title">Inside the Engineering</h2>
          </header>
          <div className="engineering-stage">
            <div className="engineering-callouts engineering-callouts--left">
              {engineeringCallouts.slice(0, 2).map((callout, index) => (
                <article
                  className={`engineering-callout${activeCallout === index ? ' is-active' : ''}`}
                  key={callout.id}
                  ref={(element) => { calloutRefs.current[index] = element }}
                  aria-hidden={!reduceMotion && activeCallout !== index}
                >
                  <span>{callout.eyebrow}</span>
                  <h3>{callout.title}</h3>
                  <p>{callout.detail}</p>
                </article>
              ))}
            </div>
            <div className="engineering-video-shell">
              <video
                className="engineering-video"
                src="/20261224_181714_UTC_0.mp4"
                muted
                controls
                playsInline
                loop
                preload="none"
                poster="/Gemini_Generated_Image_19cb62f9881e8c0c.png"
                aria-label="Engineering animation; use the video controls to play"
                onTimeUpdate={handleEngineeringTimeUpdate}
              />
            </div>
            <div className="engineering-callouts engineering-callouts--right">
              {engineeringCallouts.slice(2).map((callout, offset) => {
                const index = offset + 2
                return (
                  <article
                    className={`engineering-callout${activeCallout === index ? ' is-active' : ''}`}
                    key={callout.id}
                    ref={(element) => { calloutRefs.current[index] = element }}
                    aria-hidden={!reduceMotion && activeCallout !== index}
                  >
                    <span>{callout.eyebrow}</span>
                    <h3>{callout.title}</h3>
                    <p>
                      {callout.id === 'battery'
                        ? `Up to ${model.videoPlayback} of video playback on ${model.shortName}.`
                        : callout.detail}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
          <div
            className="engineering-timeline"
            role="progressbar"
            aria-label="Engineering video progress"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={Math.round(videoProgress * 100)}
          >
            <span style={{ transform: `scaleX(${videoProgress})` }} />
          </div>
        </div>
      </section>

      {featureSections.map((feature, index) => (
        <section
          className={`feature-section feature-section--${feature.id} discover-reveal`}
          id={feature.id}
          key={feature.id}
        >
          <div className="feature-index">0{index + 1}</div>
          <div className="feature-icon" aria-hidden="true">
            <FeatureIcon id={feature.id} />
          </div>
          <div className="feature-copy">
            <p>{feature.eyebrow}</p>
            <h2>{feature.title}</h2>
            <span>{feature.copy}</span>
          </div>
          {feature.id === 'design' && (
            <div className="feature-product">
              <PhoneVisual model={model} colour={colour} compact />
            </div>
          )}
          {feature.id === 'display' && (
            <div className="display-demo" aria-label="Display specifications">
              <strong>{model.display}</strong>
              <span>Super Retina XDR</span>
              <div className="display-brightness">3000 <small>nits</small></div>
            </div>
          )}
          {feature.id === 'camera' && (
            <div className="camera-demo">
              <div className="camera-ring"><Camera /></div>
              <strong>48MP</strong>
              <span>Fusion Main</span>
              <small>ƒ/1.48–ƒ/4.0</small>
            </div>
          )}
          {feature.id === 'chip' && (
            <div className="chip-demo">
              <div className="chip-core">A20<small>PRO</small></div>
              <span>Dual 16-core Neural Engine</span>
            </div>
          )}
          {feature.id === 'intelligence' && (
            <div className="intelligence-demo">
              <span>Hey Siri,</span>
              <strong>Plan my next week.</strong>
              <div className="intelligence-orb" />
            </div>
          )}
          {feature.id === 'battery' && (
            <div className="battery-demo">
              <BatteryCharging />
              <strong>50%</strong>
              <span>in around 15 min*</span>
            </div>
          )}
        </section>
      ))}

      <section className="connectivity discover-reveal" id="connectivity">
        <div>
          <p>Connectivity</p>
          <h2>Closer than ever.</h2>
        </div>
        <div className="connectivity-grid">
          <article><Radio /><strong>5G</strong><span>Sub-6 GHz and mmWave</span></article>
          <article><Maximize2 /><strong>Wi-Fi 7</strong><span>Apple N1 wireless networking</span></article>
          <article><Sparkles /><strong>Satellite</strong><span>Emergency, Messages and Find My</span></article>
        </div>
      </section>

      <section className="specifications discover-reveal" id="specifications">
        <div className="spec-heading">
          <p>Tech Specs</p>
          <h2>Every detail.<br />Exactly.</h2>
        </div>
        <div className="spec-list">
          {technicalSpecs.map((spec, index) => (
            <article className={openSpec === index ? 'is-open' : ''} key={spec.title}>
              <button
                type="button"
                onClick={() => setOpenSpec(openSpec === index ? -1 : index)}
                aria-expanded={openSpec === index}
              >
                <span>{spec.title}</span>
                <ChevronDown />
              </button>
              {openSpec === index && (
                <div className="spec-rows">
                  {spec.rows.map(([label, value]) => (
                    <div key={label}><span>{label}</span><strong>{value}</strong></div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className={`buy-section${isOpeningStore ? ' is-opening-store' : ''}`} id="buy">
        <PhoneVisual model={model} colour={colour} compact />
        <div>
          <p>Your configuration</p>
          <h2>From your next<br />great moment.</h2>
          <div className="purchase-summary" aria-live="polite">
            <strong>{model.name}</strong>
            <span>{colour.name} · {storage}</span>
          </div>
          <button className="buy-now-button" type="button" onClick={handleBuyIphone}>
            Buy Now ↗
          </button>
          <p className="purchase-note">
            Your selections are a preview only. Confirm your configuration and checkout on Apple’s official store. We never collect payment details.
          </p>
        </div>
      </section>

      <footer className="discover-footer">
        <span>iPhone 18 Pro</span>
        <span>
          Independent guide · Specs checked {productReference.checkedLabel}
        </span>
        <a href={productReference.url} target="_blank" rel="noopener noreferrer">
          Official specification source
        </a>
        <Link to="/guides">Buying, accessibility and repair guides</Link>
        <Link to="/">Back to overview</Link>
      </footer>
    </main>
  )
}

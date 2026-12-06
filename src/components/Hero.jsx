import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { thumbnails } from '../data/thumbnails'
import { ArrowRight, Sparkle } from './Icons'
import './Hero.css'

const deck = [
  { ...thumbnails[1], slot: 'back-left' },
  { ...thumbnails[4], slot: 'back-right' },
  { ...thumbnails[0], slot: 'front' },
]

const words = ['Make them', 'stop']

export default function Hero() {
  const heroRef = useRef(null)
  const stageRef = useRef(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 90, damping: 20, mass: 0.6 })
  const springY = useSpring(pointerY, { stiffness: 90, damping: 20, mass: 0.6 })
  const tiltY = useTransform(springX, [-0.5, 0.5], [-14, 14])
  const tiltX = useTransform(springY, [-0.5, 0.5], [8, -8])

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const deckRotate = useTransform(scrollYProgress, [0, 1], [0, -14])
  const deckY = useTransform(scrollYProgress, [0, 1], [0, 130])
  const deckScale = useTransform(scrollYProgress, [0, 1], [1, 0.86])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="container hero__inner">
        <motion.div className="hero__copy" style={{ y: copyY, opacity: copyOpacity }}>
          <motion.div
            className="hero__top"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="eyebrow">Minecraft thumbnail design</span>
            <span className="hero__avail">
              <i aria-hidden="true" />
              Two slots open this month
            </span>
          </motion.div>

          <h1 className="hero__title">
            {words.map((word, index) => (
              <span className="hero__line" key={word}>
                <motion.span
                  className="hero__line-inner"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.15, delay: 0.15 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
            <span className="hero__line hero__line--accent">
              <motion.span
                className="hero__line-inner"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.15, delay: 0.39, ease: [0.22, 1, 0.36, 1] }}
              >
                <em>scrolling.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
          >
            I&apos;m Viaan. I build 3D-composited Minecraft thumbnails for creators who care about the
            click — cinematic light, readable poses and a frame that survives a phone screen.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.72 }}
          >
            <a className="btn btn--primary" href="#work">
              See the work
              <span className="btn__icon">
                <ArrowRight size={16} />
              </span>
            </a>
            <a className="btn btn--ghost" href="#contact">
              Book a slot
            </a>
          </motion.div>

          <motion.div
            className="hero__foot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.95 }}
          >
            <span>Blender · Photoshop</span>
            <span className="hero__foot-divider" aria-hidden="true" />
            <span>Working with creators worldwide</span>
          </motion.div>
        </motion.div>

        <div className="hero__visual">
          <div className="hero__halo" aria-hidden="true" />

          <motion.div
            className="hero__stage"
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            style={{ y: deckY, scale: deckScale }}
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div className="hero__deck" style={{ rotateY: deckRotate }}>
              <motion.div className="hero__deck-tilt" style={{ rotateX: tiltX, rotateY: tiltY }}>
                {deck.map((item, index) => (
                  <div key={item.id} className={`deck-card deck-card--${item.slot}`}>
                    <motion.div
                      className="deck-card__float"
                      animate={{ y: [0, index === 2 ? -12 : -8, 0] }}
                      transition={{
                        duration: 7 + index,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: index * 0.6,
                      }}
                    >
                      <img
                        src={item.src}
                        alt={`${item.title} — Minecraft thumbnail`}
                        width="1600"
                        height="900"
                        loading="eager"
                        fetchPriority={index === 2 ? 'high' : 'low'}
                      />
                      <span className="deck-card__sheen" aria-hidden="true" />
                    </motion.div>
                    <span className="deck-card__tag">0{index + 1}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero__note"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <Sparkle size={13} />
            <span>Concept within 6 hours · first render in 24</span>
          </motion.div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  )
}

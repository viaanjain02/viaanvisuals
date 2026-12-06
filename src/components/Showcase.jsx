import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { CATEGORIES, thumbnails } from '../data/thumbnails'
import ThumbnailCard from './ThumbnailCard'
import Lightbox from './Lightbox'
import './Showcase.css'

export default function Showcase() {
  const [active, setActive] = useState('All Work')
  const [openItem, setOpenItem] = useState(null)
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const ghostLeftY = useTransform(scrollYProgress, [0, 1], [90, -90])
  const ghostRightY = useTransform(scrollYProgress, [0, 1], [-70, 110])
  const ghostRotate = useTransform(scrollYProgress, [0, 1], [-8, 2])

  const visible =
    active === 'All Work' ? thumbnails : thumbnails.filter((item) => item.category === active)

  const closeLightbox = () => setOpenItem(null)

  const bookFromLightbox = () => {
    setOpenItem(null)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="section showcase" id="work" ref={sectionRef}>
      <motion.div
        className="showcase__ghost showcase__ghost--left"
        style={{ y: ghostLeftY, rotate: ghostRotate }}
        aria-hidden="true"
      >
        <img src="/assets/thumb-5.jpg" alt="" loading="lazy" width="1600" height="900" />
      </motion.div>
      <motion.div
        className="showcase__ghost showcase__ghost--right"
        style={{ y: ghostRightY }}
        aria-hidden="true"
      >
        <img src="/assets/thumb-3.jpg" alt="" loading="lazy" width="1600" height="900" />
      </motion.div>

      <div className="container">
        <div className="showcase__head">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Selected work</span>
            <h2 className="section-title">
              Frames built for
              <br />
              the <em>first glance.</em>
            </h2>
          </motion.div>

          <motion.div
            className="showcase__aside"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>
              Six recent commissions across SMP, PvP and modded Minecraft. Open any frame for the hook,
              lighting and expression decisions behind it.
            </p>
            <span className="showcase__aside-meta">1280 × 720 masters · built mobile-first</span>
          </motion.div>
        </div>

        <div className="filters" role="group" aria-label="Filter thumbnails by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter${active === category ? ' is-active' : ''}`}
              onClick={() => setActive(category)}
              aria-pressed={active === category}
            >
              {active === category && (
                <motion.span
                  layoutId="filter-pill"
                  className="filter__pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                />
              )}
              <span className="filter__label">{category}</span>
            </button>
          ))}
        </div>

        <div className="work-grid">
          <AnimatePresence initial={false}>
            {visible.map((item, index) => (
              <ThumbnailCard key={item.id} item={item} index={index} onOpen={setOpenItem} />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <Lightbox item={openItem} onClose={closeLightbox} onBook={bookFromLightbox} />
    </section>
  )
}

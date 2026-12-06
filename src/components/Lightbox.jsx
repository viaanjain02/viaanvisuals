import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { ArrowRight, Close } from './Icons'

const details = [
  { key: 'hook', label: 'The Hook' },
  { key: 'lighting', label: 'Lighting & Depth' },
  { key: 'expression', label: 'Expression & Pose' },
  { key: 'typography', label: 'Text Hierarchy' },
]

export default function Lightbox({ item, onClose, onBook }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!item) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.classList.add('is-locked')
    window.addEventListener('keydown', onKey)
    panelRef.current?.focus()
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [item, onClose])

  if (!item) return null

  return createPortal(
    <motion.div
      className="lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.div
        className="lightbox__panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="lightbox__top">
          <span className="chip">{item.category}</span>
          <span className="lightbox__ctr">1280 × 720 master</span>
          <button className="lightbox__close" type="button" onClick={onClose} aria-label="Close breakdown">
            <Close size={19} />
          </button>
        </div>

        <div className="lightbox__image">
          <img src={item.src} alt={item.title} width="1600" height="900" />
        </div>

        <div className="lightbox__body">
          <h3 className="lightbox__title" id="lightbox-title">
            {item.title}
          </h3>
          <p className="lightbox__niche">{item.niche}</p>

          <div className="breakdown">
            {details.map((detail) => (
              <div className="breakdown__item" key={detail.key}>
                <h4>{detail.label}</h4>
                <p>{item[detail.key]}</p>
              </div>
            ))}
          </div>

          <div className="lightbox__footer">
            <div className="lightbox__palette">
              <span className="lightbox__palette-label">Palette</span>
              <div className="swatches">
                {item.palette.map((color) => (
                  <span key={color} style={{ background: color }} title={color} />
                ))}
              </div>
            </div>
            <div className="lightbox__cta">
              <p>Want this treatment on your next upload?</p>
              <button className="btn btn--primary btn--sm" type="button" onClick={onBook}>
                Book this style
                <span className="btn__icon">
                  <ArrowRight size={15} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}

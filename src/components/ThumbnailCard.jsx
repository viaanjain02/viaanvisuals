import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowRight } from './Icons'
import './ThumbnailCard.css'

export default function ThumbnailCard({ item, index, onOpen }) {
  const ref = useRef(null)
  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const springX = useSpring(pointerX, { stiffness: 180, damping: 24 })
  const springY = useSpring(pointerY, { stiffness: 180, damping: 24 })
  const rotateY = useTransform(springX, [0, 1], [-6, 6])
  const rotateX = useTransform(springY, [0, 1], [5, -5])
  const glareX = useTransform(springX, [0, 1], ['0%', '100%'])
  const glareY = useTransform(springY, [0, 1], ['0%', '100%'])
  const glare = useMotionTemplate`radial-gradient(300px circle at ${glareX} ${glareY}, rgba(255,255,255,0.16), transparent 66%)`

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width)
    pointerY.set((event.clientY - rect.top) / rect.height)
  }

  const resetTilt = () => {
    pointerX.set(0.5)
    pointerY.set(0.5)
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      className="thumb-card"
      onClick={() => onOpen(item)}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      style={{ transformPerspective: 1100, rotateX, rotateY }}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.995 }}
      aria-label={`Open thumbnail breakdown: ${item.title}`}
    >
      <span className="thumb-card__frame">
        <img src={item.src} alt={item.title} width="1600" height="900" loading="lazy" decoding="async" />
        <span className="thumb-card__glare" style={{ background: glare }} aria-hidden="true" />
        <span className="thumb-card__index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="thumb-card__open">
          Open frame
          <ArrowRight size={14} />
        </span>
      </span>

      <span className="thumb-card__meta">
        <span className="thumb-card__line">
          <span className="thumb-card__tag">{item.niche}</span>
          <span className="thumb-card__category">{item.category}</span>
        </span>
        <span className="thumb-card__title">{item.title}</span>
      </span>
    </motion.button>
  )
}

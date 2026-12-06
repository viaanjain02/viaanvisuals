import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { thumbnails } from '../data/thumbnails'
import './Statement.css'

export default function Statement() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const lineOne = useTransform(scrollYProgress, [0.02, 0.26], [0.16, 1])
  const lineTwo = useTransform(scrollYProgress, [0.2, 0.48], [0.16, 1])
  const lineThree = useTransform(scrollYProgress, [0.42, 0.7], [0.16, 1])
  const caption = useTransform(scrollYProgress, [0.62, 0.84], [0, 1])

  const frameyLeft = useTransform(scrollYProgress, [0, 1], [110, -110])
  const frameyRight = useTransform(scrollYProgress, [0, 1], [-90, 120])
  const frameRotateLeft = useTransform(scrollYProgress, [0, 1], [-14, -4])
  const frameRotateRight = useTransform(scrollYProgress, [0, 1], [12, 2])

  return (
    <section className="statement" id="craft" ref={ref}>
      <div className="statement__sticky">
        <motion.div
          className="statement__frame statement__frame--left"
          style={{ y: frameyLeft, rotate: frameRotateLeft }}
          aria-hidden="true"
        >
          <img src={thumbnails[2].src} alt="" loading="lazy" width="1600" height="900" />
        </motion.div>
        <motion.div
          className="statement__frame statement__frame--right"
          style={{ y: frameyRight, rotate: frameRotateRight }}
          aria-hidden="true"
        >
          <img src={thumbnails[5].src} alt="" loading="lazy" width="1600" height="900" />
        </motion.div>

        <div className="container statement__inner">
          <span className="eyebrow">The craft</span>

          <p className="statement__text">
            <span className="statement__line">
              <motion.span style={{ opacity: lineOne }}>A thumbnail isn&apos;t a picture.</motion.span>
            </span>
            <span className="statement__line">
              <motion.span style={{ opacity: lineTwo }}>
                It&apos;s the <em>first second</em> of your
              </motion.span>
            </span>
            <span className="statement__line">
              <motion.span style={{ opacity: lineThree }}>video — and it decides.</motion.span>
            </span>
          </p>

          <motion.div className="statement__caption" style={{ opacity: caption }}>
            <span className="statement__rule" aria-hidden="true" />
            <p>
              Every frame is composited in Blender, painted in Photoshop and checked at 320px before it
              ever ships. If the idea doesn&apos;t read at arm&apos;s length, it isn&apos;t finished.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'motion/react'
import { ArrowRight } from './Icons'
import './Process.css'

const steps = [
  {
    number: '01',
    title: 'Concept & hook',
    copy: 'You send the video idea, title and a rough deadline. Within six hours I reply with two or three hook directions — expression, threat and text angle.',
    meta: 'Same-day concept',
  },
  {
    number: '02',
    title: '3D render & paint-over',
    copy: 'Your skin is rigged in Blender, posed in the scene, then lit and painted over in Photoshop so it still reads at 320px on a phone.',
    meta: 'Blender + Photoshop',
  },
  {
    number: '03',
    title: 'CTR polish & delivery',
    copy: 'Contrast pass, text hierarchy, mobile crop check and a final A/B variant before the 1280×720 file lands in your Discord.',
    meta: '24–48h delivery',
  },
]

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="process__head">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Process</span>
            <h2 className="section-title">
              From raw idea to
              <br />
              <em>click-winner.</em>
            </h2>
          </motion.div>

          <motion.p
            className="process__intro"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            No mood boards that go nowhere. Every commission follows the same tight loop, so you always
            know what lands in your inbox — and when.
          </motion.p>
        </div>

        <ol className="process__list">
          {steps.map((step, index) => (
            <motion.li
              className="process__step"
              key={step.number}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="process__num">{step.number}</span>
              <div className="process__body">
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
              <span className="process__meta">{step.meta}</span>
            </motion.li>
          ))}
        </ol>

        <motion.div
          className="process__cta"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p>
            No fixed menus — scope is agreed on a short call, then quoted in writing before anything
            starts.
          </p>
          <a className="btn btn--ghost" href="#contact">
            Start a project
            <span className="btn__icon">
              <ArrowRight size={16} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

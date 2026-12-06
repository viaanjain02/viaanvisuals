import { motion } from 'motion/react'
import './Testimonials.css'

const reviews = [
  {
    name: 'Gabo Games',
    role: 'SMP creator',
    initials: 'GG',
    quote:
      "Viaan's first thumbnail made a video I'd written off look like the biggest upload on my channel. He sent two expression variants with it, so I could actually test which face did the work.",
  },
  {
    name: 'MiaBuilds',
    role: 'Hardcore creator',
    initials: 'MB',
    quote:
      'I have worked with four thumbnail designers in three years. Viaan is the only one who reads the script before opening Photoshop — and still lands the render the next morning.',
  },
  {
    name: 'BlockBrawler',
    role: 'Bedwars channel',
    initials: 'BB',
    quote:
      'Bedwars thumbnails go stale fast. He rebuilt my skin as a custom 3D rig, so every upload looks like my channel without me sending a single reference.',
  },
]

export default function Testimonials() {
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="reviews__head">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Reviews</span>
            <h2 className="section-title">
              Creators come back
              <br />
              for the <em>next upload.</em>
            </h2>
          </motion.div>

          <motion.p
            className="reviews__intro"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Notes from SMP, hardcore and PvP channels — the kind of feedback that arrives at 2am, right
            before an upload.
          </motion.p>
        </div>

        <div className="reviews__grid">
          {reviews.map((review, index) => (
            <motion.figure
              className="review"
              key={review.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="review__mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote>
                <p>{review.quote}</p>
              </blockquote>

              <figcaption className="review__foot">
                <span className="review__avatar" aria-hidden="true">
                  {review.initials}
                </span>
                <span className="review__who">
                  <strong>{review.name}</strong>
                  <span>{review.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

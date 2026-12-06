import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { BRAND, EMAIL, NAV_LINKS, SOCIALS } from '../data/site'
import { ArrowRight, Check, Mail, SOCIAL_ICONS } from './Icons'
import './ContactFooter.css'

const PROJECT_OPTIONS = ['Single thumbnail', 'Content pack', 'Monthly retainer', 'Not sure yet']

const emptyForm = {
  channel: '',
  project: 'Content pack',
  idea: '',
  contact: '',
}

export default function ContactFooter() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [reference, setReference] = useState('')
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const update = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => (current[field] ? { ...current, [field]: '' } : current))
  }

  const validate = () => {
    const next = {}
    if (values.channel.trim().length < 2) next.channel = 'Add your channel name or link.'
    if (!values.project) next.project = 'Pick what you need.'
    if (values.idea.trim().length < 10) next.idea = 'Give me the video idea and deadline (10+ characters).'
    const contact = values.contact.trim()
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact)
    const isDiscord = /^@?[a-z0-9._]{2,32}$/i.test(contact)
    if (!contact) next.contact = 'Add a Discord handle or email.'
    else if (!isEmail && !isDiscord) next.contact = 'Use an email or a Discord handle like @viaan.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setStatus('loading')
    timerRef.current = setTimeout(() => {
      setReference(`VV-${Math.floor(1000 + Math.random() * 9000)}`)
      setStatus('success')
    }, 1400)
  }

  const resetForm = () => {
    setValues(emptyForm)
    setErrors({})
    setStatus('idle')
    setReference('')
  }

  return (
    <>
      <section className="section contact" id="contact">
        <div className="container">
          <div className="contact__grid">
            <motion.div
              className="contact__copy"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow">Book a slot</span>
              <h2 className="section-title contact__title">
                Let&apos;s build your
                <br />
                <em>next frame.</em>
              </h2>
              <p className="section-sub">
                Send the video idea and deadline. You&apos;ll get a concept direction within six hours,
                a first render within 24 — and a thumbnail you can actually test.
              </p>

              <ul className="contact__facts">
                <li>
                  <Check size={13} /> Three commissions a week, so every frame gets a real concept pass
                </li>
                <li>
                  <Check size={13} /> A/B expression variants included, not sold as an extra
                </li>
                <li>
                  <Check size={13} /> Source files and 3D rigs on packs and retainers
                </li>
              </ul>

              <a className="contact__email" href={`mailto:${EMAIL}`}>
                <Mail size={15} />
                {EMAIL}
              </a>

              <div className="contact__socials">
                <span>Elsewhere</span>
                <div>
                  {SOCIALS.map((social) => {
                    const Icon = SOCIAL_ICONS[social.icon]
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                      >
                        <Icon size={17} />
                      </a>
                    )
                  })}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="contact__form-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {status === 'success' ? (
                <div className="form-success" role="status">
                  <span className="form-success__icon" aria-hidden="true">
                    <Check size={22} />
                  </span>
                  <h3>Request received.</h3>
                  <p>
                    I&apos;ll reply to <strong>{values.contact}</strong> within six hours with a concept
                    direction for <strong>{values.channel}</strong>.
                  </p>
                  <dl className="form-success__meta">
                    <div>
                      <dt>Reference</dt>
                      <dd>{reference}</dd>
                    </div>
                    <div>
                      <dt>Project</dt>
                      <dd>{values.project}</dd>
                    </div>
                  </dl>
                  <button className="form-success__reset" type="button" onClick={resetForm}>
                    Send another request
                  </button>
                </div>
              ) : (
                <form className="form" onSubmit={handleSubmit} noValidate>
                  <div className="form__head">
                    <h3>Send a project brief</h3>
                    <span className="form__tag">Replies within 6h</span>
                  </div>

                  <div className="form__field">
                    <label htmlFor="channel">Channel name or link</label>
                    <input
                      id="channel"
                      name="channel"
                      type="text"
                      value={values.channel}
                      onChange={update('channel')}
                      placeholder="@KianPlays or youtube.com/@kianplays"
                      aria-invalid={Boolean(errors.channel)}
                      aria-describedby={errors.channel ? 'channel-error' : undefined}
                      autoComplete="off"
                    />
                    {errors.channel && (
                      <span className="form__error" id="channel-error">
                        {errors.channel}
                      </span>
                    )}
                  </div>

                  <div className="form__field">
                    <label htmlFor="project">What do you need?</label>
                    <div className="form__select">
                      <select
                        id="project"
                        name="project"
                        value={values.project}
                        onChange={update('project')}
                        aria-invalid={Boolean(errors.project)}
                        aria-describedby={errors.project ? 'project-error' : undefined}
                      >
                        {PROJECT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.project && (
                      <span className="form__error" id="project-error">
                        {errors.project}
                      </span>
                    )}
                  </div>

                  <div className="form__field">
                    <label htmlFor="idea">Video idea &amp; deadline</label>
                    <textarea
                      id="idea"
                      name="idea"
                      rows="3"
                      value={values.idea}
                      onChange={update('idea')}
                      placeholder="100 Days in a Hardcore SMP — need it by Friday. Current thumbnail is getting ignored."
                      aria-invalid={Boolean(errors.idea)}
                      aria-describedby={errors.idea ? 'idea-error' : undefined}
                    />
                    {errors.idea && (
                      <span className="form__error" id="idea-error">
                        {errors.idea}
                      </span>
                    )}
                  </div>

                  <div className="form__field">
                    <label htmlFor="contact">Discord or email</label>
                    <input
                      id="contact"
                      name="contact"
                      type="text"
                      value={values.contact}
                      onChange={update('contact')}
                      placeholder="@kianplays or kian@yourchannel.com"
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'contact-error' : undefined}
                      autoComplete="off"
                    />
                    {errors.contact && (
                      <span className="form__error" id="contact-error">
                        {errors.contact}
                      </span>
                    )}
                  </div>

                  <button className="btn btn--primary form__submit" type="submit" disabled={status === 'loading'}>
                    {status === 'loading' ? (
                      <>
                        <span className="spinner" aria-hidden="true" />
                        Sending brief…
                      </>
                    ) : (
                      <>
                        Send request
                        <span className="btn__icon">
                          <ArrowRight size={16} />
                        </span>
                      </>
                    )}
                  </button>

                  <p className="form__note">
                    Nothing is charged until the concept is approved. Your details stay between us.
                  </p>
                  <p className="form__note form__note--email">
                    Prefer email? <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </p>
                  <p className="sr-only" aria-live="polite">
                    {status === 'loading' ? 'Sending your request' : ''}
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <a href="#top" className="footer__logo-link" aria-label={`${BRAND.name} home`}>
              <img src="/assets/logo.png" alt="" width="40" height="40" loading="lazy" />
            </a>
            <div>
              <strong>
                Viaan <em>Visuals</em>
              </strong>
              <p>3D Minecraft thumbnails for creators who care how the first frame lands.</p>
            </div>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            <span className="footer__nav-title">Explore</span>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#contact">Book a slot</a>
          </nav>

          <div className="footer__social-wrap">
            <span className="footer__nav-title">Follow</span>
            <div className="footer__socials">
              {SOCIALS.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon]
                return (
                  <a
                    key={social.label}
                    className="footer__social"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <Icon size={17} />
                  </a>
                )
              })}
            </div>
            <a className="footer__email" href={`mailto:${EMAIL}`}>
              <Mail size={15} />
              {EMAIL}
            </a>
          </div>
        </div>

        <div className="container footer__bottom">
          <span>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </span>
          <span className="footer__disclaimer">
            Minecraft is a trademark of Mojang Studios. Not affiliated or endorsed.
          </span>
          <a className="footer__top" href="#top">
            Back to top
            <ArrowRight size={13} />
          </a>
        </div>
      </footer>
    </>
  )
}

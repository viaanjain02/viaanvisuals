import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { BRAND, NAV_LINKS } from '../data/site'
import { ArrowRight, Close, Menu } from './Icons'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.classList.add('is-locked')
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}>
      <div className="container nav__inner">
        <a className="nav__brand" href="#top" onClick={close} aria-label={`${BRAND.name} — home`}>
          <img className="nav__logo" src="/assets/logo.png" alt="" width="34" height="34" />
          <span className="nav__name">
            Viaan <em>Visuals</em>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {NAV_LINKS.map((link, index) => (
            <a key={link.href} className="nav__link" href={link.href}>
              <span className="nav__index">0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <a className="btn btn--ghost btn--sm nav__cta" href="#contact">
            Book a slot
            <span className="btn__icon">
              <ArrowRight size={14} />
            </span>
          </a>
          <button
            className="nav__toggle"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <Close size={22} /> : <Menu />}
          </button>
        </div>
      </div>

      <motion.span className="nav__progress" style={{ scaleX: progress }} aria-hidden="true" />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-drawer"
            className="nav__drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="nav__drawer-nav" aria-label="Mobile">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  className="nav__drawer-link"
                  href={link.href}
                  onClick={close}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.06, duration: 0.4 }}
                >
                  <span className="nav__drawer-index">0{index + 1}</span>
                  <span>{link.label}</span>
                  <ArrowRight size={20} />
                </motion.a>
              ))}
            </nav>
            <div className="nav__drawer-actions">
              <a className="btn btn--primary" href="#contact" onClick={close}>
                Book a slot
                <span className="btn__icon">
                  <ArrowRight size={16} />
                </span>
              </a>
              <p className="nav__drawer-note">Three commissions a week · replies within 6 hours</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

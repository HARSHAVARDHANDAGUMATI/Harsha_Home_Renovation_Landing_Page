import { useEffect, useState } from 'react'
import { FaBars, FaHouseChimney } from 'react-icons/fa6'
import Button from '../common/Button'
import ThemeToggle from '../ui/ThemeToggle'
import useScrollSpy from '../../hooks/useScrollSpy'
import { navLinks, navSectionIds } from '../../utils/constants'
import { cx, scrollToSection } from '../../utils/helpers'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const activeId = useScrollSpy(navSectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigate = (id) => {
    scrollToSection(id)
    setOpen(false)
  }

  return (
    <header className={cx('navbar', scrolled && 'scrolled')}>
      <div className="container nav-inner">
        <button className="brand" type="button" onClick={() => navigate('home')} aria-label="Go to home">
          <span className="brand-mark">
            <FaHouseChimney />
          </span>
          <span>Aurora Renovations</span>
        </button>

        <nav className={cx('nav-links', open && 'open')} aria-label="Main navigation">
          {navLinks.map((link) => (
            <button
              className={activeId === link.id ? 'active' : ''}
              key={link.id}
              type="button"
              onClick={() => navigate(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <Button className="desktop-cta" type="button" onClick={() => navigate('contact')}>
            Free Consultation
          </Button>
          <Button
            aria-label="Open menu"
            className="btn-icon menu-toggle"
            type="button"
            variant="secondary"
            onClick={() => setOpen((value) => !value)}
          >
            <FaBars />
          </Button>
        </div>
      </div>
    </header>
  )
}

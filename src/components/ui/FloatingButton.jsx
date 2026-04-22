import { useEffect, useState } from 'react'
import { FaCalendarCheck, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import Button from '../common/Button'
import { PHONE_NUMBER, WHATSAPP_NUMBER } from '../../utils/constants'
import { cx, scrollToSection } from '../../utils/helpers'

export default function FloatingButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.55)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={cx('floating-button', visible && 'visible')}>
      <div className="quick-contact">
        <Button
          aria-label="Book consultation"
          className="btn-icon floating-book-desktop"
          type="button"
          onClick={() => scrollToSection('contact')}
        >
          <FaCalendarCheck />
        </Button>
        <Button
          as="a"
          aria-label="Call Aurora Renovations"
          className="btn-icon"
          href={`tel:${PHONE_NUMBER}`}
          variant="secondary"
        >
          <FaPhone />
        </Button>
        <Button
          as="a"
          aria-label="Chat on WhatsApp"
          className="btn-icon"
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          rel="noreferrer"
          target="_blank"
          variant="secondary"
        >
          <FaWhatsapp />
        </Button>
      </div>
      <Button className="floating-primary" type="button" onClick={() => scrollToSection('contact')}>
        <FaCalendarCheck /> Book Consultation
      </Button>
    </div>
  )
}

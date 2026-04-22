import { FaEnvelope, FaLocationDot, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import Container from '../../components/common/Container'
import SectionTitle from '../../components/common/SectionTitle'
import { EMAIL, PHONE_NUMBER, WHATSAPP_NUMBER } from '../../utils/constants'
import ContactForm from './ContactForm'

export default function Contact() {
  return (
    <section className="section" id="contact">
      <Container>
        <div className="contact-grid">
          <div>
            <SectionTitle
              eyebrow="Book a consultation"
              title="Tell us what your home should become."
              text="Share your room, budget, and dream details. We will respond with next steps, timeline guidance, and a recommended planning path."
            />
            <div className="contact-list">
              <a className="contact-link" href={`tel:${PHONE_NUMBER}`}>
                <FaPhone /> {PHONE_NUMBER}
              </a>
              <a className="contact-link" href={`mailto:${EMAIL}`}>
                <FaEnvelope /> {EMAIL}
              </a>
              <a className="contact-link" href={`https://wa.me/${WHATSAPP_NUMBER}`} rel="noreferrer" target="_blank">
                <FaWhatsapp /> WhatsApp quick consult
              </a>
              <span className="contact-link">
                <FaLocationDot /> Serving premium homes across the metro area
              </span>
            </div>
          </div>
          <ContactForm />
        </div>
      </Container>
    </section>
  )
}

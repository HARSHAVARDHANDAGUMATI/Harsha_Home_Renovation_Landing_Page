import { FaArrowRight, FaShieldHeart, FaStar } from 'react-icons/fa6'
import Button from '../../components/common/Button'
import Container from '../../components/common/Container'
import { scrollToSection } from '../../utils/helpers'

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy reveal-up">
            <span className="section-eyebrow">Design-build renovation studio</span>
            <h1>
              Renovate your home into a <span>beautiful daily ritual.</span>
            </h1>
            <p>
              Premium kitchen, bathroom, bedroom, and living room transformations guided by polished design,
              transparent planning, and skilled local craft.
            </p>
            <div className="hero-actions">
              <Button type="button" onClick={() => scrollToSection('contact')}>
                Get Free Consultation <FaArrowRight />
              </Button>
              <Button type="button" variant="secondary" onClick={() => scrollToSection('gallery')}>
                View Projects
              </Button>
            </div>
            <div className="hero-trust">
              <div className="trust-item">
                <strong>420+</strong>
                <span>renovations delivered</span>
              </div>
              <div className="trust-item">
                <strong>4.9/5</strong>
                <span>average client rating</span>
              </div>
              <div className="trust-item">
                <strong>14 yr</strong>
                <span>design-build experience</span>
              </div>
            </div>
          </div>

          <div className="hero-media reveal-scale">
            <div className="hero-image-main">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1300&q=80"
                alt="Luxury renovated living room"
                loading="eager"
              />
            </div>
            <div className="hero-image-small">
              <img
                src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=800&q=80"
                alt="Premium renovation design detail"
                loading="lazy"
              />
            </div>
            <div className="hero-badge hero-badge-top">
              <FaStar />
              <div>
                <strong>White-glove planning</strong>
                <span style={{ color: 'var(--muted)', display: 'block', fontSize: '.86rem' }}>From vision to walkthrough</span>
              </div>
            </div>
            <div className="hero-badge hero-badge-bottom">
              <FaShieldHeart />
              <div>
                <strong>Licensed partners</strong>
                <span style={{ color: 'var(--muted)', display: 'block', fontSize: '.86rem' }}>Insured trade network</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

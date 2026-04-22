import Container from '../../components/common/Container'
import SectionTitle from '../../components/common/SectionTitle'
import { services } from '../../data/servicesData'
import ServiceCard from './ServiceCard'

export default function Services() {
  return (
    <section className="section section-alt" id="services">
      <Container>
        <SectionTitle
          eyebrow="Our services"
          title="Whole-home polish, room by room."
          text="Choose a focused room refresh or a coordinated renovation plan. Every service blends visual design with practical build sequencing."
        />
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </Container>
    </section>
  )
}

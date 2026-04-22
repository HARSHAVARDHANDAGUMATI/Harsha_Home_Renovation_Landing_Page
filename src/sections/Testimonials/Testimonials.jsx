import Container from '../../components/common/Container'
import SectionTitle from '../../components/common/SectionTitle'
import { testimonials } from '../../data/testimonialsData'
import TestimonialCard from './TestimonialCard'

export default function Testimonials() {
  return (
    <section className="section section-alt" id="testimonials">
      <Container>
        <SectionTitle
          centered
          eyebrow="Client stories"
          title="Homes that feel as good as they look."
          text="Clear communication, premium details, and a process that respects your daily life."
        />
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </section>
  )
}

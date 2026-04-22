import Accordion from '../../components/ui/Accordion'
import Container from '../../components/common/Container'
import SectionTitle from '../../components/common/SectionTitle'
import { faqs } from '../../data/faqData'

export default function FAQ() {
  return (
    <section className="section section-alt" id="faq">
      <Container>
        <SectionTitle
          centered
          eyebrow="Questions"
          title="What homeowners ask before starting."
          text="Quick answers about timing, materials, consultations, and living through the work."
        />
        <Accordion items={faqs} />
      </Container>
    </section>
  )
}

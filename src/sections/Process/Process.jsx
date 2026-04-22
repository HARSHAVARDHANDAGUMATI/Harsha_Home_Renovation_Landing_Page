import Container from '../../components/common/Container'
import SectionTitle from '../../components/common/SectionTitle'
import StepCard from './StepCard'

const steps = [
  { title: 'Consult', text: 'We map your goals, priorities, budget comfort, and project constraints.' },
  { title: 'Design', text: 'You receive layouts, palettes, finish direction, and a clear renovation plan.' },
  { title: 'Build', text: 'Trusted trades execute the work with scheduled updates and daily site care.' },
  { title: 'Reveal', text: 'Final styling, quality checks, and a walkthrough complete the transformation.' },
]

export default function Process() {
  return (
    <section className="section" id="process">
      <Container>
        <SectionTitle
          eyebrow="Renovation process"
          title="A calm path from idea to reveal."
          text="A premium result needs a disciplined process. We keep every phase visible, documented, and easy to follow."
        />
        <div className="process-grid">
          {steps.map((step, index) => (
            <StepCard index={index} key={step.title} step={step} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default function StepCard({ step, index }) {
  return (
    <article className="step-card reveal-up">
      <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
      <h3>{step.title}</h3>
      <p>{step.text}</p>
    </article>
  )
}

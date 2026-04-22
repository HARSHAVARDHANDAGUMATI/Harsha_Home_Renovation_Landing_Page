export default function SectionTitle({ eyebrow, title, text, centered = false }) {
  return (
    <div
      className="section-title reveal-up"
      style={{ marginInline: centered ? 'auto' : undefined, textAlign: centered ? 'center' : undefined }}
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  )
}

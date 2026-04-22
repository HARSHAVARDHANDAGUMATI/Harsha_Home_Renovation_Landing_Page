export default function ServiceCard({ service }) {
  const Icon = service.icon

  return (
    <article className="service-card reveal-up">
      <div className="service-icon">
        <Icon />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </article>
  )
}

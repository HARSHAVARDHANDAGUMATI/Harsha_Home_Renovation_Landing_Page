import { FaStar } from 'react-icons/fa6'
import { getInitials } from '../../utils/helpers'

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="testimonial-card">
      <div className="stars" aria-label="Five star review">
        {Array.from({ length: 5 }).map((_, index) => (
          <FaStar key={index} />
        ))}
      </div>
      <p style={{ marginTop: 18 }}>"{testimonial.quote}"</p>
      <div className="testimonial-author">
        <span className="avatar">{getInitials(testimonial.name)}</span>
        <div>
          <strong>{testimonial.name}</strong>
          <span style={{ color: 'var(--muted)', display: 'block', fontSize: '.88rem' }}>{testimonial.role}</span>
        </div>
      </div>
    </article>
  )
}

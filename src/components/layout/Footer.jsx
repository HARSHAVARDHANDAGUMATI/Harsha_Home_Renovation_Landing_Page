import Container from '../common/Container'
import { EMAIL, PHONE_NUMBER } from '../../utils/constants'

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer-grid">
          <div>
            <h3>Aurora Renovations</h3>
            <p>Premium residential remodeling for thoughtful homeowners who care about craft, clarity, and calm project delivery.</p>
          </div>
          <div>
            <h4>Services</h4>
            <p>Kitchen</p>
            <p>Bathroom</p>
            <p>Living Room</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>
              <a href={`tel:${PHONE_NUMBER}`}>{PHONE_NUMBER}</a>
            </p>
            <p>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
          <div>
            <h4>Hours</h4>
            <p>Mon-Fri 8:00-6:00</p>
            <p>Sat by appointment</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}

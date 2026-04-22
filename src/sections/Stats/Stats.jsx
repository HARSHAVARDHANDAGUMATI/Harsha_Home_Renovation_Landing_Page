import Container from '../../components/common/Container'
import Counter from '../../components/ui/Counter'
import { stats } from '../../data/statsData'

export default function Stats() {
  return (
    <section className="section" id="stats">
      <Container>
        <div className="stats-grid">
          {stats.map((stat) => (
            <Counter key={stat.label} {...stat} />
          ))}
        </div>
      </Container>
    </section>
  )
}

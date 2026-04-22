import BeforeAfterSlider from '../../components/ui/BeforeAfterSlider'
import Button from '../../components/common/Button'
import Container from '../../components/common/Container'
import ImageSlider from '../../components/ui/ImageSlider'
import SectionTitle from '../../components/common/SectionTitle'
import { beforeAfterImages, heroSlides } from '../../data/galleryData'
import { scrollToSection } from '../../utils/helpers'

export default function BeforeAfter() {
  return (
    <section className="section" id="before-after">
      <Container>
        <div className="before-after-layout">
          <div className="reveal-up">
            <SectionTitle
              eyebrow="Before and after"
              title="Drag the reveal and see the transformation."
              text="Use the comparison handle to inspect how layout, lighting, and finish upgrades change the feeling of a room."
            />
            <Button type="button" onClick={() => scrollToSection('contact')}>
              Plan My Transformation
            </Button>
          </div>
          <BeforeAfterSlider before={beforeAfterImages.before} after={beforeAfterImages.after} />
        </div>
        <div style={{ marginTop: 38 }}>
          <ImageSlider images={heroSlides} />
        </div>
      </Container>
    </section>
  )
}

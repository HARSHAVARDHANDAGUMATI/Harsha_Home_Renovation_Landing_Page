import { useMemo, useState } from 'react'
import Container from '../../components/common/Container'
import SectionTitle from '../../components/common/SectionTitle'
import { galleryItems } from '../../data/galleryData'
import GalleryCard from './GalleryCard'
import GalleryFilter from './GalleryFilter'

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return galleryItems
    return galleryItems.filter((item) => item.category === activeFilter || item.style === activeFilter)
  }, [activeFilter])

  return (
    <section className="section section-alt" id="gallery">
      <Container>
        <div className="gallery-toolbar">
          <SectionTitle
            eyebrow="Project gallery"
            title="Curated renovations with personality."
            text="Filter by room or style and explore detailed, high-finish spaces."
          />
          <GalleryFilter activeFilter={activeFilter} onChange={setActiveFilter} />
        </div>
        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <GalleryCard item={item} key={item.id} />
          ))}
        </div>
      </Container>
    </section>
  )
}

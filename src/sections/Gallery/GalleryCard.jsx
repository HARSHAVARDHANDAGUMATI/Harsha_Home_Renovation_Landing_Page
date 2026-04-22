export default function GalleryCard({ item }) {
  return (
    <article className="gallery-card reveal-up">
      <div className="gallery-image">
        <img src={item.image} alt={item.title} loading="lazy" />
      </div>
      <div className="gallery-content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="tag-row">
          <span className="tag">{item.category}</span>
          <span className="tag">{item.style}</span>
        </div>
      </div>
    </article>
  )
}

import { galleryFilters } from '../../utils/constants'

export default function GalleryFilter({ activeFilter, onChange }) {
  return (
    <div className="filter-pills" aria-label="Gallery filters">
      {galleryFilters.map((filter) => (
        <button
          className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
          key={filter}
          type="button"
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}

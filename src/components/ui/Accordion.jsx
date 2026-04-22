import { useState } from 'react'
import { FaPlus } from 'react-icons/fa6'

export default function Accordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <article className="faq-item" key={item.question}>
            <button className="faq-trigger" type="button" onClick={() => setOpenIndex(isOpen ? -1 : index)}>
              {item.question}
              <FaPlus style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 180ms ease' }} />
            </button>
            {isOpen ? <div className="faq-content">{item.answer}</div> : null}
          </article>
        )
      })}
    </div>
  )
}

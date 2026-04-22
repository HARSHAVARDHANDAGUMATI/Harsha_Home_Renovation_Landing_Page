import { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa6'
import Button from '../common/Button'
import { cx } from '../../utils/helpers'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Button
      aria-label="Scroll to top"
      className={cx('btn-icon scroll-top', visible && 'visible')}
      type="button"
      variant="secondary"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <FaArrowUp />
    </Button>
  )
}

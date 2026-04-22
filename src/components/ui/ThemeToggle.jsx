import { FaMoon, FaSun } from 'react-icons/fa6'
import Button from '../common/Button'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <Button
      aria-label="Toggle dark and light mode"
      className="btn-icon"
      type="button"
      variant="secondary"
      onClick={toggleTheme}
    >
      {isDark ? <FaSun /> : <FaMoon />}
    </Button>
  )
}

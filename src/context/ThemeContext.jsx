/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from 'react'
import useDarkMode from '../hooks/useDarkMode'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const value = useDarkMode()
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)

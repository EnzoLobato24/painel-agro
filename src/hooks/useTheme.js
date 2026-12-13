import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext'

/** Acesso ao tema de qualquer componente: const { theme, toggleTheme } = useTheme() */
export function useTheme() {
  return useContext(ThemeContext)
}

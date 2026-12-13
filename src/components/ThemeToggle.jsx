import { useTheme } from '../hooks/useTheme'
import { Button } from './Button'

/** Alterna entre tema claro e escuro (a escolha fica salva no localStorage). */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const dark = theme === 'dark'
  return (
    <Button variant="ghost" onClick={toggleTheme} aria-pressed={dark} aria-label={dark ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'}>
      <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
      <span className="hidden sm:inline">{dark ? 'Claro' : 'Escuro'}</span>
    </Button>
  )
}

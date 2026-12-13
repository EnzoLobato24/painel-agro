import { createContext } from 'react'

// Context API: guarda o tema atual ('light' | 'dark') e a função para alternar.
export const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} })

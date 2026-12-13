import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo-nexar.svg'
import { Button } from './Button'
import { ThemeToggle } from './ThemeToggle'

const LINKS = [
  { to: '/', label: 'Início', end: true },
  { to: '/culturas', label: 'Culturas' },
  { to: '/sobre', label: 'Sobre' },
]

const linkClass = ({ isActive }) =>
  `toque flex items-center rounded-lg px-3 text-sm font-medium ${isActive ? 'bg-superficie-2 text-tinta' : 'text-tinta-2 hover:bg-superficie-2'}`

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-10 border-b border-borda bg-pagina/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Painel Agro — ir para o início">
          <img src={logo} alt="Nexar Automações" width={36} height={36} className="h-9 w-9 rounded-lg" />
          <span className="text-lg font-semibold">Painel Agro</span>
        </Link>

        <nav aria-label="Principal" className="ml-4 hidden gap-1 md:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} {...l} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <Button variant="ghost" className="md:hidden" aria-expanded={open} aria-controls="menu-mobile" aria-label="Abrir menu" onClick={() => setOpen((v) => !v)}>
            <span aria-hidden="true">{open ? '✕' : '☰'}</span>
          </Button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Principal (celular)" className="flex flex-col gap-1 border-t border-borda px-4 py-2 md:hidden">
          {LINKS.map((l) => (
            <NavLink key={l.to} {...l} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

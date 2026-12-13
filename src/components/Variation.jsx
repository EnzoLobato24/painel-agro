import { fmt } from '../utils/format'

/** Variação percentual colorida (verde sobe, vermelho cai), com seta para não depender só da cor. */
export function Variation({ value }) {
  if (value === null || value === undefined || Number.isNaN(value)) return <span className="text-tinta-3">—</span>
  const color = value > 0 ? 'text-texto-ok' : value < 0 ? 'text-texto-critico' : 'text-tinta-2'
  const arrow = value > 0 ? '▲' : value < 0 ? '▼' : '■'
  return (
    <span className={`num whitespace-nowrap font-medium ${color}`}>
      <span aria-hidden="true" className="text-[0.7em]">
        {arrow}
      </span>{' '}
      {fmt.variacao(value)}
    </span>
  )
}

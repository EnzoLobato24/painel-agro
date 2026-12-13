const inteiro = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })
const percentual = new Intl.NumberFormat('pt-BR', { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const percentualSinal = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: 'exceptZero',
})
const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

const reaisCompacto = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact', maximumFractionDigits: 2 })

const vazio = (v) => v === null || v === undefined || Number.isNaN(v)

export const fmt = {
  int: (v) => (vazio(v) ? '—' : inteiro.format(v)),
  toneladas: (v) => (vazio(v) ? '—' : `${inteiro.format(v)} t`),
  /** o IBGE informa o valor em mil reais */
  reaisDeMil: (v) => (vazio(v) ? '—' : reais.format(v * 1000)),
  /** versão curta para os indicadores: R$ 76,24 bi */
  reaisDeMilCompacto: (v) => (vazio(v) ? '—' : reaisCompacto.format(v * 1000)),
  pct: (v) => (vazio(v) ? '—' : percentual.format(v)),
  variacao: (v) => (vazio(v) ? '—' : percentualSinal.format(v)),
}

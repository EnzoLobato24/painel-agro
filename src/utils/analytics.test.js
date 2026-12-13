import { describe, expect, it } from 'vitest'
import { analisarPorCultura, totalizar, ultimosAnos, variacao } from './analytics'

const linhas = [
  { cultura: 'feijao', estado: 'MA', ano: 2025, toneladas: 120, valor: 600 },
  { cultura: 'feijao', estado: 'MA', ano: 2024, toneladas: 100, valor: 400 },
  { cultura: 'feijao', estado: 'PI', ano: 2025, toneladas: 80, valor: 300 },
  { cultura: 'feijao', estado: 'PI', ano: 2024, toneladas: 100, valor: 350 },
  { cultura: 'soja', estado: 'MA', ano: 2025, toneladas: 1000, valor: 5000 },
  { cultura: 'soja', estado: 'MA', ano: 2024, toneladas: null, valor: null },
]

describe('analytics', () => {
  it('calcula a variação e devolve null sem base', () => {
    expect(variacao(120, 100)).toBeCloseTo(0.2)
    expect(variacao(5, 0)).toBeNull()
  })

  it('acha os dois últimos anos', () => {
    expect(ultimosAnos(linhas)).toEqual({ atual: 2025, anterior: 2024 })
  })

  it('analisa por cultura: share, variações e ordem de valor', () => {
    const a = analisarPorCultura(linhas, ['MA'])
    expect(a.map((l) => l.cultura)).toEqual(['soja', 'feijao'])
    const feijao = a.find((l) => l.cultura === 'feijao')
    expect(feijao.toneladas).toBe(120)
    expect(feijao.variacao).toBeCloseTo(0.2)
    expect(feijao.share).toBeCloseTo(120 / 200) // MA ÷ (MA + PI)
    expect(feijao.deltaTotal).toBe(0) // 200 em 2025 contra 200 em 2024
    expect(a.find((l) => l.cultura === 'soja').variacao).toBeNull() // dado ausente no ano anterior
  })

  it('totaliza o recorte', () => {
    const t = totalizar(analisarPorCultura(linhas, ['MA']))
    expect(t.toneladas).toBe(1120)
    expect(t.valor).toBe(5600)
  })
})

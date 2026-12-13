// Regras de análise (as mesmas ideias de um painel comercial): variação contra o ano anterior
// e participação ("share") de um recorte no total comparado.

const soma = (linhas, campo) => linhas.reduce((total, l) => total + (l[campo] ?? 0), 0)

/** Variação percentual de `atual` sobre `anterior`; sem base de comparação devolve null. */
export function variacao(atual, anterior) {
  return anterior > 0 ? atual / anterior - 1 : null
}

/** Os dois anos mais recentes presentes nas linhas: { atual, anterior }. */
export function ultimosAnos(linhas) {
  const anos = [...new Set(linhas.map((l) => l.ano))].sort((a, b) => b - a)
  return { atual: anos[0], anterior: anos[1] }
}

/**
 * Por cultura: produção do recorte (estados escolhidos) × total das UFs comparadas.
 * - toneladas / valor: ano atual do recorte; anterior: ano anterior
 * - share: participação do recorte na produção da cultura (todas as UFs)
 * - deltaTotal / variacaoTotal: variação da produção da cultura em todas as UFs
 */
export function analisarPorCultura(linhas, estadosEscolhidos) {
  const { atual, anterior } = ultimosAnos(linhas)
  const doAno = (l, ano) => l.ano === ano
  const noRecorte = (l) => estadosEscolhidos.includes(l.estado)

  const culturas = [...new Set(linhas.map((l) => l.cultura))]
  return culturas
    .map((cultura) => {
      const daCultura = linhas.filter((l) => l.cultura === cultura)
      const recorte = daCultura.filter(noRecorte)
      const toneladas = soma(recorte.filter((l) => doAno(l, atual)), 'toneladas')
      const toneladasAnt = soma(recorte.filter((l) => doAno(l, anterior)), 'toneladas')
      const valor = soma(recorte.filter((l) => doAno(l, atual)), 'valor')
      const valorAnt = soma(recorte.filter((l) => doAno(l, anterior)), 'valor')
      const totalAtual = soma(daCultura.filter((l) => doAno(l, atual)), 'toneladas')
      const totalAnterior = soma(daCultura.filter((l) => doAno(l, anterior)), 'toneladas')
      return {
        cultura,
        toneladas,
        toneladasAnt,
        variacao: variacao(toneladas, toneladasAnt),
        valor,
        variacaoValor: variacao(valor, valorAnt),
        share: totalAtual > 0 ? toneladas / totalAtual : null,
        deltaTotal: totalAtual - totalAnterior,
        variacaoTotal: variacao(totalAtual, totalAnterior),
      }
    })
    .sort((a, b) => b.valor - a.valor) // ordem de maior valor de produção, como nas telas do painel comercial
}

/** Totais das linhas analisadas. */
export function totalizar(analise) {
  const toneladas = soma(analise, 'toneladas')
  const toneladasAnt = soma(analise, 'toneladasAnt')
  return { toneladas, toneladasAnt, variacao: variacao(toneladas, toneladasAnt), valor: soma(analise, 'valor') }
}

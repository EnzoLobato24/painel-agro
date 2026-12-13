import { request } from './api'

// API pública de dados agregados do IBGE — Produção Agrícola Municipal (tabela 1612, lavouras temporárias).
// Documentação: https://servicodados.ibge.gov.br/api/docs/agregados
const BASE_URL = 'https://servicodados.ibge.gov.br/api/v3/agregados/1612'
const VAR_TONELADAS = 214 // quantidade produzida (t)
const VAR_VALOR = 215 // valor da produção (mil reais)

export const CULTURAS = [
  { id: '2702', nome: 'Feijão' },
  { id: '2708', nome: 'Mandioca' },
  { id: '2711', nome: 'Milho' },
  { id: '2713', nome: 'Soja' },
  { id: '2692', nome: 'Arroz' },
  { id: '2696', nome: 'Cana-de-açúcar' },
]

export const ESTADOS = [
  { id: '21', sigla: 'MA', nome: 'Maranhão' },
  { id: '15', sigla: 'PA', nome: 'Pará' },
  { id: '22', sigla: 'PI', nome: 'Piauí' },
  { id: '23', sigla: 'CE', nome: 'Ceará' },
  { id: '29', sigla: 'BA', nome: 'Bahia' },
  { id: '17', sigla: 'TO', nome: 'Tocantins' },
]

/** O IBGE usa "-", "..." e "X" para dado ausente ou sigiloso. */
const toNumber = (value) => (/^-?\d+(\.\d+)?$/.test(value ?? '') ? Number(value) : null)

/**
 * Produção dos dois últimos anos publicados, por cultura e estado.
 * Devolve linhas simples: { cultura, estado, ano, toneladas, valor } (valor em mil reais).
 */
export async function getProducao({ signal } = {}) {
  const culturas = CULTURAS.map((c) => c.id).join(',')
  const estados = ESTADOS.map((e) => e.id).join(',')
  const url =
    `${BASE_URL}/periodos/-2/variaveis/${VAR_TONELADAS}|${VAR_VALOR}` +
    `?localidades=N3[${estados}]&classificacao=81[${culturas}]`
  const resposta = await request(url, { signal })

  const linhas = new Map()
  for (const variavel of resposta) {
    const campo = Number(variavel.id) === VAR_TONELADAS ? 'toneladas' : 'valor'
    for (const resultado of variavel.resultados) {
      const idCultura = Object.keys(resultado.classificacoes[0].categoria)[0]
      for (const serie of resultado.series) {
        for (const [ano, valor] of Object.entries(serie.serie)) {
          const chave = `${idCultura}|${serie.localidade.id}|${ano}`
          const linha = linhas.get(chave) ?? { cultura: idCultura, estado: serie.localidade.id, ano: Number(ano) }
          linha[campo] = toNumber(valor)
          linhas.set(chave, linha)
        }
      }
    }
  }
  return [...linhas.values()]
}

import { useState } from 'react'
import { Card } from '../components/Card'
import { DataTable } from '../components/DataTable'
import { ErrorMessage, Loading } from '../components/StateMessage'
import { Variation } from '../components/Variation'
import { useFetch } from '../hooks/useFetch'
import { CULTURAS, ESTADOS, getProducao } from '../services/ibge'
import { analisarPorCultura, totalizar, ultimosAnos } from '../utils/analytics'
import { fmt } from '../utils/format'

const nomeCultura = (id) => CULTURAS.find((c) => c.id === id)?.nome ?? id

export default function Culturas() {
  const [estado, setEstado] = useState('21') // Maranhão
  const { data, error, loading, retry } = useFetch((signal) => getProducao({ signal }), [])

  const analise = data ? analisarPorCultura(data, [estado]) : []
  const total = totalizar(analise)
  const anos = data ? ultimosAnos(data) : {}
  const nomeEstado = ESTADOS.find((e) => e.id === estado)?.nome

  const columns = [
    { key: 'cultura', label: 'Cultura', primary: true, render: (l) => nomeCultura(l.cultura) },
    { key: 'ton', label: 'Produção (t)', numeric: true, render: (l) => fmt.int(l.toneladas) },
    { key: 'ant', label: 'Ano anterior (t)', numeric: true, render: (l) => fmt.int(l.toneladasAnt) },
    { key: 'var', label: 'Variação', numeric: true, render: (l) => <Variation value={l.variacao} /> },
    { key: 'valor', label: 'Valor da produção', numeric: true, render: (l) => fmt.reaisDeMil(l.valor) },
    { key: 'share', label: 'Participação nas 6 UFs', numeric: true, render: (l) => fmt.pct(l.share) },
    { key: 'cat', label: 'Variação das 6 UFs', numeric: true, render: (l) => <Variation value={l.variacaoTotal} /> },
  ]

  const footer = {
    label: `Total · ${fmt.toneladas(total.toneladas)} · ${fmt.variacao(total.variacao)}`,
    render: (c) =>
      ({ cultura: 'Total', ton: fmt.int(total.toneladas), ant: fmt.int(total.toneladasAnt), var: <Variation value={total.variacao} />, valor: fmt.reaisDeMil(total.valor) })[c.key] ?? '',
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Análise por cultura</h1>
        <p className="mt-1 max-w-2xl text-sm text-tinta-2">
          Escolha um estado e compare cada cultura com o ano anterior e com a produção das outras cinco unidades da federação analisadas.
        </p>
      </div>

      <label className="flex w-full flex-col text-xs text-tinta-3 sm:w-64">
        Estado
        <select className="toque mt-1 rounded-lg border border-borda bg-superficie px-3 text-sm text-tinta" value={estado} onChange={(e) => setEstado(e.target.value)}>
          {ESTADOS.map((e) => (
            <option key={e.id} value={e.id}>
              {e.nome}
            </option>
          ))}
        </select>
      </label>

      <Card title={nomeEstado} description={anos.atual ? `Ano ${anos.atual} × ${anos.anterior} · culturas em ordem de maior valor de produção` : undefined}>
        {loading && <Loading />}
        {error && <ErrorMessage error={error} onRetry={retry} />}
        {data && <DataTable columns={columns} rows={analise} rowKey={(l) => l.cultura} footer={footer} />}
        <p className="mt-3 text-xs text-tinta-3">
          Participação = produção do estado ÷ produção da cultura nas 6 UFs analisadas (MA, PA, PI, CE, BA e TO). Valores ausentes ou sigilosos no IBGE aparecem como “—”.
        </p>
      </Card>
    </div>
  )
}

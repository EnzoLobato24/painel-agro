import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { ErrorMessage, Loading } from '../components/StateMessage'
import { Variation } from '../components/Variation'
import { useFetch } from '../hooks/useFetch'
import { CULTURAS, ESTADOS, getProducao } from '../services/ibge'
import { analisarPorCultura, totalizar, ultimosAnos } from '../utils/analytics'
import { fmt } from '../utils/format'

const TODOS_OS_ESTADOS = ESTADOS.map((e) => e.id)
const nomeCultura = (id) => CULTURAS.find((c) => c.id === id)?.nome ?? id

function Indicator({ label, value, extra }) {
  return (
    <div className="min-w-0 rounded-lg bg-superficie-2 p-3">
      <p className="text-xs text-tinta-3">{label}</p>
      <p className="num truncate text-lg font-semibold" title={value}>
        {value}
      </p>
      {extra && <div className="text-xs">{extra}</div>}
    </div>
  )
}

export default function Home() {
  const { data, error, loading, retry } = useFetch((signal) => getProducao({ signal }), [])

  const analise = data ? analisarPorCultura(data, TODOS_OS_ESTADOS) : []
  const total = totalizar(analise)
  const anos = data ? ultimosAnos(data) : {}
  const maior = analise[0]

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Produção agrícola do Norte e Nordeste</h1>
        <p className="mt-1 max-w-2xl text-sm text-tinta-2">
          Painel com dados públicos do IBGE (Produção Agrícola Municipal): quanto cada estado produz de feijão, mandioca, milho, soja, arroz e cana, e como isso
          variou em relação ao ano anterior.
        </p>
      </div>

      <Card title="Resumo" description={anos.atual ? `Ano ${anos.atual} × ${anos.anterior} · ${ESTADOS.length} estados` : undefined}>
        {loading && <Loading />}
        {error && <ErrorMessage error={error} onRetry={retry} />}
        {data && (
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            <Indicator label="Produção total" value={fmt.toneladas(total.toneladas)} extra={<Variation value={total.variacao} />} />
            <Indicator label="Valor da produção" value={fmt.reaisDeMilCompacto(total.valor)} />
            <Indicator label="Culturas analisadas" value={String(analise.length)} />
            <Indicator label="Cultura de maior valor" value={maior ? nomeCultura(maior.cultura) : '—'} extra={maior && <span className="text-tinta-2">{fmt.reaisDeMil(maior.valor)}</span>} />
          </div>
        )}
      </Card>

      <Card title="Ranking das culturas" description="Em ordem de maior valor de produção.">
        {loading && <Loading />}
        {data && (
          <ol className="flex flex-col gap-2">
            {analise.map((l, i) => (
              <li key={l.cultura} className="grid grid-cols-[1.5rem_1fr_auto] items-center gap-2 text-sm">
                <span className="num text-tinta-3">{i + 1}</span>
                <div className="min-w-0">
                  <p className="font-medium">{nomeCultura(l.cultura)}</p>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-superficie-2" aria-hidden="true">
                    <div className="h-full rounded-full bg-serie-1" style={{ width: `${Math.max(2, (l.valor / maior.valor) * 100)}%` }} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="num">{fmt.toneladas(l.toneladas)}</p>
                  <Variation value={l.variacao} />
                </div>
              </li>
            ))}
          </ol>
        )}
        <div className="mt-4">
          <Link to="/culturas">
            <Button variant="primary">Analisar por cultura e estado</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

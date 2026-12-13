import { Card } from '../components/Card'

const TECNOLOGIAS = ['React 19', 'React Router 7', 'Tailwind CSS 4', 'Vite', 'Context API (tema)', 'API pública do IBGE']

export default function About() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Sobre o projeto</h1>
      <Card title="Painel Agro">
        <div className="flex max-w-3xl flex-col gap-3 text-sm text-tinta-2">
          <p>
            Aplicação React criada como projeto de portfólio. Ela consome a API pública de dados agregados do IBGE (Produção Agrícola Municipal) e mostra a produção de seis culturas em
            seis estados do Norte e Nordeste, com variação sobre o ano anterior e participação de cada estado.
          </p>
          <p>
            A arquitetura segue a mesma organização de um sistema comercial real desenvolvido pela Nexar Automações: páginas separadas dos componentes reutilizáveis, chamadas HTTP
            isoladas em <code className="text-tinta">services/</code> e regras de análise em funções puras.
          </p>
        </div>
      </Card>
      <Card title="Tecnologias">
        <ul className="flex flex-wrap gap-2">
          {TECNOLOGIAS.map((t) => (
            <li key={t} className="rounded-full bg-superficie-2 px-3 py-1 text-xs">
              {t}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

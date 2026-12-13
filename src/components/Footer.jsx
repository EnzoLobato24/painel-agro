export function Footer() {
  return (
    <footer className="mt-10 border-t border-borda">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-xs text-tinta-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Painel Agro · projeto acadêmico desenvolvido por <strong className="font-medium text-tinta-2">Nexar Automações</strong>
        </p>
        <p>
          Dados públicos:{' '}
          <a className="text-serie-1 underline" href="https://servicodados.ibge.gov.br/api/docs/agregados" target="_blank" rel="noreferrer">
            IBGE · Produção Agrícola Municipal
          </a>
        </p>
      </div>
    </footer>
  )
}

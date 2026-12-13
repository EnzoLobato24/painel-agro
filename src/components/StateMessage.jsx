import { Button } from './Button'

/** Estados de uma requisição: carregando e erro (com botão de tentar de novo). */
export function Loading({ text = 'Carregando dados do IBGE…' }) {
  return (
    <p role="status" className="flex items-center gap-2 py-6 text-sm text-tinta-2">
      <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-borda border-t-serie-1" />
      {text}
    </p>
  )
}

export function ErrorMessage({ error, onRetry }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-2 py-4 text-sm">
      <p className="text-texto-critico">{error?.message ?? 'Algo deu errado.'}</p>
      {onRetry && <Button onClick={onRetry}>Tentar de novo</Button>}
    </div>
  )
}

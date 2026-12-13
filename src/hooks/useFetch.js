import { useCallback, useEffect, useState } from 'react'

/**
 * Executa uma função assíncrona (ex.: uma chamada de services/) e devolve o estado da requisição.
 * `load(signal)` recebe um AbortSignal para cancelar quando a tela sai ou os parâmetros mudam.
 */
export function useFetch(load, deps) {
  const [state, setState] = useState({ data: null, error: null, loading: true })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let current = true
    // eslint-disable-next-line react-hooks/set-state-in-effect -- marca "carregando" a cada nova requisição
    setState((s) => ({ ...s, loading: true, error: null }))
    load(controller.signal)
      .then((data) => current && setState({ data, error: null, loading: false }))
      .catch((error) => {
        if (current && error.name !== 'AbortError') setState({ data: null, error, loading: false })
      })
    return () => {
      current = false
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- as dependências são as de quem chama
  }, [...deps, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...state, retry }
}

// Camada de serviço: toda chamada HTTP do app passa por aqui (nenhuma página usa fetch direto).

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** fetch + JSON com tratamento de erro padronizado. */
export async function request(url, { signal, ...options } = {}) {
  let response
  try {
    response = await fetch(url, { signal, headers: { Accept: 'application/json' }, ...options })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiError('Sem conexão com a API. Verifique a internet e tente de novo.', 0)
  }
  if (!response.ok) {
    throw new ApiError(`A API respondeu com erro (${response.status}).`, response.status)
  }
  return response.json()
}

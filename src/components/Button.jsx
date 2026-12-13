const VARIANTS = {
  primary: 'bg-serie-1 text-white border-transparent hover:brightness-110',
  secondary: 'bg-superficie text-tinta border-borda hover:bg-superficie-2',
  ghost: 'bg-transparent text-tinta-2 border-transparent hover:bg-superficie-2',
}

/** Botão base. `variant`: primary | secondary | ghost. Aceita qualquer prop de <button>. */
export function Button({ variant = 'secondary', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`toque inline-flex items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}

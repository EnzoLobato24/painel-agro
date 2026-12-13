/** Cartão base: título e descrição opcionais, conteúdo em `children`. */
export function Card({ title, description, action, children, className = '' }) {
  return (
    <section className={`min-w-0 rounded-xl border border-borda bg-superficie p-4 md:p-5 ${className}`}>
      {(title || action) && (
        <header className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            {title && <h2 className="text-base font-semibold text-tinta">{title}</h2>}
            {description && <p className="mt-0.5 text-sm text-tinta-2">{description}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}

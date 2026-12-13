/**
 * Tabela responsiva: no celular cada linha vira um cartão; no desktop, tabela normal.
 * columns: [{ key, label, render(row), numeric, primary }] — `primary` é o título do cartão.
 */
export function DataTable({ columns, rows, rowKey, footer }) {
  const primary = columns.find((c) => c.primary) ?? columns[0]
  const others = columns.filter((c) => c !== primary)
  return (
    <div>
      <ul className="flex flex-col gap-2 md:hidden">
        {rows.map((row) => (
          <li key={rowKey(row)} className="rounded-lg border border-borda p-3">
            <p className="font-medium">{primary.render(row)}</p>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
              {others.map((c) => (
                <div key={c.key} className="min-w-0">
                  <dt className="text-xs text-tinta-3">{c.label}</dt>
                  <dd className="num truncate">{c.render(row)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
        {footer && <li className="rounded-lg bg-superficie-2 p-3 text-sm font-semibold">{footer.label}</li>}
      </ul>

      <div className="hidden overflow-x-auto rounded-lg border border-borda md:block">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-superficie-2 text-left text-tinta-2">
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={`px-3 py-2 font-medium ${c.numeric ? 'text-right' : ''}`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={rowKey(row)} className="border-t border-grade">
                {columns.map((c) => (
                  <td key={c.key} className={`whitespace-nowrap px-3 py-2 ${c.numeric ? 'num text-right' : ''}`}>
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          {footer && (
            <tfoot className="border-t-2 border-grade bg-superficie-2 font-semibold">
              <tr>
                {columns.map((c) => (
                  <td key={c.key} className={`whitespace-nowrap px-3 py-2 ${c.numeric ? 'num text-right' : ''}`}>
                    {footer.render(c)}
                  </td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  )
}

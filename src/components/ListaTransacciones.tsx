import type { Transaccion } from '../types'

interface Props {
  transacciones: Transaccion[]
}

const categoriaEmoji: Record<string, string> = {
  alimentacion: '🍔',
  transporte: '🚌',
  entretenimiento: '🎮',
  salud: '💊',
  educacion: '📚',
  servicios: '💡',
  otro: '📦',
  ingreso: '💵',
}

function ListaTransacciones({ transacciones }: Props) {
  const recientes = transacciones.slice(0, 5)

  if (transacciones.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-6 text-center text-gray-400 text-sm">
        No hay transacciones todavía
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-gray-800">Transacciones Recientes</h2>
        <button className="text-xs text-blue-600 hover:underline">Ver todas</button>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-400 text-xs border-b border-gray-100">
            <th className="text-left pb-2">Descripción</th>
            <th className="text-left pb-2">Fecha</th>
            <th className="text-right pb-2">Monto</th>
          </tr>
        </thead>
        <tbody>
          {recientes.map(t => (
            <tr key={t.id} className="border-b border-gray-50 last:border-0">
              <td className="py-3 flex items-center gap-2">
                <span className="text-lg">{categoriaEmoji[t.categoria] ?? '📦'}</span>
                <span className="text-gray-700 font-medium">{t.descripcion}</span>
              </td>
              <td className="py-3 text-gray-400">
                {new Date(t.fecha).toLocaleDateString('es-CO', {
                  day: 'numeric',
                  month: 'short',
                })}
              </td>
              <td className={`py-3 text-right font-medium ${t.tipo === 'ingreso' ? 'text-green-500' : 'text-red-400'}`}>
                {t.tipo === 'ingreso' ? '+' : '-'}${t.monto.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ListaTransacciones
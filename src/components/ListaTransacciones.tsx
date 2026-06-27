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
}

function ListaTransacciones({ transacciones }: Props) {
  if (transacciones.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-6 text-center text-gray-400 text-sm">
        No hay transacciones todavía
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-3">
      <h2 className="text-lg font-medium">Transacciones</h2>
      {transacciones.map(t => (
        <div key={t.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
          <div className="flex items-center gap-3">
            <span className="text-xl">{categoriaEmoji[t.categoria]}</span>
            <div>
              <p className="text-sm font-medium">{t.descripcion}</p>
              <p className="text-xs text-gray-400">{t.categoria}</p>
            </div>
          </div>
          <span className={`text-sm font-medium ${t.tipo === 'ingreso' ? 'text-green-600' : 'text-red-500'}`}>
            {t.tipo === 'ingreso' ? '+' : '-'}${t.monto.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  )

  
}

export default ListaTransacciones
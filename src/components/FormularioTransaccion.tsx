import { useState } from 'react'
import type { Transaccion } from '../types'

interface Props {
  onAgregar: (transaccion: Transaccion) => void
}

function FormularioTransaccion({ onAgregar }: Props) {
  const [tipo, setTipo] = useState<'ingreso' | 'gasto'>('gasto')
  const [categoria, setCategoria] = useState('otro')
  const [descripcion, setDescripcion] = useState('')
  const [monto, setMonto] = useState('')

  function handleSubmit() {
    if (!descripcion || !monto) return

    const nueva: Transaccion = {
      id: crypto.randomUUID(),
      tipo,
      categoria: tipo === 'ingreso' ? 'ingreso' : categoria,
      descripcion,
      monto: Number(monto),
      fecha: new Date().toISOString(),
    }

    onAgregar(nueva)
    setDescripcion('')
    setMonto('')
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-4">
      <h2 className="text-base font-semibold text-gray-800">Acciones Rápidas</h2>

      <div className="flex gap-2">
        <button
          onClick={() => setTipo('gasto')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            tipo === 'gasto'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          Agregar Gasto
        </button>
        <button
          onClick={() => setTipo('ingreso')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            tipo === 'ingreso'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          Agregar Ingreso
        </button>
      </div>

      {tipo === 'gasto' && (
        <select
          value={categoria}
          onChange={e => setCategoria(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600"
        >
          <option value="alimentacion">🍔 Alimentación</option>
          <option value="transporte">🚌 Transporte</option>
          <option value="entretenimiento">🎮 Entretenimiento</option>
          <option value="salud">💊 Salud</option>
          <option value="educacion">📚 Educación</option>
          <option value="servicios">💡 Servicios</option>
          <option value="otro">📦 Otro</option>
        </select>
      )}

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">✏️</span>
        <input
          type="text"
          placeholder="Descripción"
          value={descripcion}
          onChange={e => setDescripcion(e.target.value)}
          className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-sm"
        />
      </div>

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
        <input
          type="number"
          placeholder="Monto"
          value={monto}
          onChange={e => setMonto(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-sm"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 transition-all"
      >
        Agregar
      </button>
    </div>
  )
}

export default FormularioTransaccion
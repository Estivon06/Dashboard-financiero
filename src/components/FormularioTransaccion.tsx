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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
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
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-4">
      <h2 className="text-lg font-medium">Nueva transacción</h2>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTipo('gasto')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium ${tipo === 'gasto' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-500'}`}
        >
          Gasto
        </button>
        <button
          type="button"
          onClick={() => setTipo('ingreso')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium ${tipo === 'ingreso' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}
        >
          Ingreso
        </button>
      </div>

      {tipo === 'gasto' && (
      <select
        value={categoria}
        onChange={e => setCategoria(e.target.value)}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
      >
        <option value="alimentacion">Alimentación</option>
        <option value="transporte">Transporte</option>
        <option value="entretenimiento">Entretenimiento</option>
        <option value="salud">Salud</option>
        <option value="educacion">Educación</option>
        <option value="servicios">Servicios</option>
        <option value="otro">Otro</option>
      </select>
    )}

      <input
        type="text"
        placeholder="Descripción"
        value={descripcion}
        onChange={e => setDescripcion(e.target.value)}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
      />

      <input
        type="number"
        placeholder="Monto"
        value={monto}
        onChange={e => setMonto(e.target.value)}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700"
      >
        Agregar
      </button>
    </form>
  )
}

export default FormularioTransaccion
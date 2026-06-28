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
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex flex-col gap-4">
      <h2 className="text-base font-semibold text-white">Acciones Rápidas</h2>
      <div className="flex gap-2">
        <button
          onClick={() => setTipo('gasto')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            tipo === 'gasto' ? 'bg-indigo-500 text-white' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
          }`}
        >Agregar Gasto</button>
        <button
          onClick={() => setTipo('ingreso')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            tipo === 'ingreso' ? 'bg-indigo-500 text-white' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
          }`}
        >Agregar Ingreso</button>
      </div>
      {tipo === 'gasto' && (
        <select
          value={categoria}
          onChange={e => setCategoria(e.target.value)}
          className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200"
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
      <input
        type="text"
        placeholder="Descripción"
        value={descripcion}
        onChange={e => setDescripcion(e.target.value)}
        className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500"
      />
      <input
        type="number"
        placeholder="Monto"
        value={monto}
        onChange={e => setMonto(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
        className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500"
      />
      <button
        onClick={handleSubmit}
        className="bg-indigo-500 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-600 transition-all"
      >Agregar</button>
    </div>
  )
}

export default FormularioTransaccion
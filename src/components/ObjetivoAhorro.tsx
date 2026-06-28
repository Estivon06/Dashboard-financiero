import { useState } from 'react'

interface Objetivo {
  id: string
  nombre: string
  monto: number
  fechaLimite: string
}

interface Props {
  ingresos: number
  gastos: number
}

function ObjetivoAhorro({ ingresos, gastos }: Props) {
  const [objetivos, setObjetivos] = useState<Objetivo[]>([])
  const [nombre, setNombre] = useState('')
  const [monto, setMonto] = useState('')
  const [fechaLimite, setFechaLimite] = useState('')

  const objetivo = objetivos[0] ?? null
  const ahorrMensual = ingresos - gastos

  function mesesHastaFecha(fecha: string) {
    const hoy = new Date()
    const limite = new Date(fecha)
    return Math.max((limite.getFullYear() - hoy.getFullYear()) * 12 + (limite.getMonth() - hoy.getMonth()), 0)
  }

  const mesesDisponibles = objetivo ? mesesHastaFecha(objetivo.fechaLimite) : 0
  const mesesNecesarios = objetivo && ahorrMensual > 0 ? Math.ceil(objetivo.monto / ahorrMensual) : Infinity
  const esAlcanzable = ahorrMensual > 0 && mesesNecesarios <= mesesDisponibles
  const proyeccionAhorro = ahorrMensual * mesesDisponibles

  function handleAgregar() {
    if (!nombre || !monto || !fechaLimite) return
    setObjetivos(prev => [...prev, { id: crypto.randomUUID(), nombre, monto: Number(monto), fechaLimite }])
    setNombre('')
    setMonto('')
    setFechaLimite('')
  }

  function handleCompletar() {
    setObjetivos(prev => prev.slice(1))
  }

  const inputClass = "bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500 w-full"

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex flex-col gap-4">
      <h2 className="text-base font-semibold text-white">🎯 Objetivos de ahorro</h2>

      {objetivo && (
        <>
          <div className="flex justify-between items-center">
            <p className="font-medium text-indigo-400">{objetivo.nombre}</p>
            <span className="text-xs text-slate-500">{objetivos.length} en cola</span>
          </div>
          <p className="text-3xl font-bold text-white">${objetivo.monto.toLocaleString()}</p>
          <div className="flex justify-between text-xs text-slate-500">
            <span>Límite: {new Date(objetivo.fechaLimite).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span>{mesesDisponibles} meses restantes</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3">
            <div className="h-3 rounded-full transition-all" style={{ width: `${Math.min((proyeccionAhorro / objetivo.monto) * 100, 100)}%`, backgroundColor: esAlcanzable ? '#4ade80' : '#f87171' }} />
          </div>
          <div className={`rounded-lg p-4 ${esAlcanzable ? 'bg-green-900/30 border border-green-800' : 'bg-red-900/30 border border-red-800'}`}>
            {ahorrMensual <= 0 ? (
              <p className="text-sm text-red-400">⚠️ Tus gastos superan tus ingresos.</p>
            ) : esAlcanzable ? (
              <p className="text-sm text-green-400">✅ Vas a lograrlo. Ahorrarías <strong>${proyeccionAhorro.toLocaleString()}</strong> de <strong>${objetivo.monto.toLocaleString()}</strong>.</p>
            ) : (
              <p className="text-sm text-red-400">⚠️ No llegarás a tiempo. Solo ahorrarías <strong>${proyeccionAhorro.toLocaleString()}</strong>. Necesitas <strong>${Math.ceil(objetivo.monto / (mesesDisponibles || 1)).toLocaleString()}</strong>/mes.</p>
            )}
          </div>
          <p className="text-xs text-slate-500 text-center">Ahorro mensual: ${ahorrMensual.toLocaleString()}</p>
          <button onClick={handleCompletar} className="bg-green-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-green-700">✅ Objetivo cumplido — siguiente</button>
        </>
      )}

      {objetivos.length > 1 && (
        <div className="border-t border-slate-700 pt-4">
          <p className="text-xs text-slate-500 mb-2">Próximos:</p>
          {objetivos.slice(1).map((o, i) => (
            <div key={o.id} className="flex justify-between text-sm py-1">
              <span className="text-slate-400">{i + 2}. {o.nombre}</span>
              <span className="text-slate-500">${o.monto.toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}

      <div className="border-t border-slate-700 pt-4 flex flex-col gap-2">
        <p className="text-xs text-slate-500">Agregar objetivo</p>
        <input type="text" placeholder="¿Qué quieres lograr?" value={nombre} onChange={e => setNombre(e.target.value)} className={inputClass} />
        <input type="number" placeholder="¿Cuánto cuesta?" value={monto} onChange={e => setMonto(e.target.value)} className={inputClass} />
        <label className="text-xs text-slate-500">Fecha límite</label>
        <input type="date" value={fechaLimite} onChange={e => setFechaLimite(e.target.value)} className={inputClass} />
        <button onClick={handleAgregar} className="bg-indigo-500 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-600">Agregar</button>
      </div>
    </div>
  )
}

export default ObjetivoAhorro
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
    const meses =
      (limite.getFullYear() - hoy.getFullYear()) * 12 +
      (limite.getMonth() - hoy.getMonth())
    return Math.max(meses, 0)
  }

  const mesesDisponibles = objetivo ? mesesHastaFecha(objetivo.fechaLimite) : 0
  const mesesNecesarios = objetivo && ahorrMensual > 0
    ? Math.ceil(objetivo.monto / ahorrMensual)
    : Infinity
  const esAlcanzable = ahorrMensual > 0 && mesesNecesarios <= mesesDisponibles
  const proyeccionAhorro = ahorrMensual * mesesDisponibles

  function handleAgregar() {
    if (!nombre || !monto || !fechaLimite) return
    setObjetivos(prev => [
      ...prev,
      { id: crypto.randomUUID(), nombre, monto: Number(monto), fechaLimite },
    ])
    setNombre('')
    setMonto('')
    setFechaLimite('')
  }

  function handleCompletar() {
    setObjetivos(prev => prev.slice(1))
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-4">
      <h2 className="text-lg font-medium">🎯 Objetivos de ahorro</h2>

      {objetivo && (
        <>
          <div className="flex justify-between items-center">
            <p className="font-medium text-blue-600">{objetivo.nombre}</p>
            <span className="text-xs text-gray-400">{objetivos.length} en cola</span>
          </div>

          <p className="text-3xl font-bold">${objetivo.monto.toLocaleString()}</p>

          <div className="flex justify-between text-xs text-gray-400">
            <span>Fecha límite: {new Date(objetivo.fechaLimite).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span>{mesesDisponibles} {mesesDisponibles === 1 ? 'mes' : 'meses'} restantes</span>
          </div>

          <div className="w-full bg-gray-100 rounded-full h-3">
            <div
              className="h-3 rounded-full transition-all"
              style={{
                width: `${Math.min((proyeccionAhorro / objetivo.monto) * 100, 100)}%`,
                backgroundColor: esAlcanzable ? '#22c55e' : '#ef4444'
              }}
            />
          </div>

          <div className={`rounded-lg p-4 ${esAlcanzable ? 'bg-green-50' : 'bg-red-50'}`}>
            {ahorrMensual <= 0 ? (
              <p className="text-sm text-red-600">
                ⚠️ Tus gastos superan tus ingresos. Reduce gastos para alcanzar tu objetivo.
              </p>
            ) : esAlcanzable ? (
              <p className="text-sm text-green-700">
                ✅ Vas a lograrlo. En {mesesDisponibles} {mesesDisponibles === 1 ? 'mes' : 'meses'} ahorrarías <strong>${proyeccionAhorro.toLocaleString()}</strong> de los <strong>${objetivo.monto.toLocaleString()}</strong> que necesitas.
              </p>
            ) : (
              <p className="text-sm text-red-600">
                ⚠️ No llegarás a tiempo. En {mesesDisponibles} {mesesDisponibles === 1 ? 'mes' : 'meses'} solo ahorrarías <strong>${proyeccionAhorro.toLocaleString()}</strong> de los <strong>${objetivo.monto.toLocaleString()}</strong> que necesitas. Necesitas ahorrar <strong>${Math.ceil(objetivo.monto / (mesesDisponibles || 1)).toLocaleString()}</strong>/mes.
              </p>
            )}
          </div>

          <p className="text-xs text-gray-400 text-center">Ahorro mensual actual: ${ahorrMensual.toLocaleString()}</p>

          <button
            onClick={handleCompletar}
            className="bg-green-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-green-700"
          >
            ✅ Objetivo cumplido — siguiente
          </button>
        </>
      )}

      {objetivos.length > 1 && (
        <div className="border-t border-gray-100 pt-4">
          <p className="text-xs text-gray-400 mb-2">Próximos objetivos:</p>
          {objetivos.slice(1).map((o, i) => (
            <div key={o.id} className="flex justify-between text-sm py-1">
              <span className="text-gray-600">{i + 2}. {o.nombre}</span>
              <span className="text-gray-400">${o.monto.toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}

      <div className="border-t border-gray-100 pt-4 flex flex-col gap-2">
        <p className="text-xs text-gray-400">Agregar objetivo</p>
        <input
          type="text"
          placeholder="¿Qué quieres lograr?"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
        />
        <input
          type="number"
          placeholder="¿Cuánto cuesta?"
          value={monto}
          onChange={e => setMonto(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
        />
        <label className="text-xs text-gray-400">Fecha límite</label>
        <input
          type="date"
          value={fechaLimite}
          onChange={e => setFechaLimite(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
        />
        <button
          onClick={handleAgregar}
          className="bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700"
        >
          Agregar
        </button>
      </div>
    </div>
  )
}

export default ObjetivoAhorro
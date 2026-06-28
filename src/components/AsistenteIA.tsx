import { useState } from 'react'
import type { Transaccion } from '../types'

interface Props {
  transacciones: Transaccion[]
  ingresos: number
  gastos: number
}

interface Mensaje {
  rol: 'usuario' | 'asistente'
  texto: string
}

function AsistenteIA({ transacciones, ingresos, gastos }: Props) {
  const [mensajes, setMensajes] = useState<Mensaje[]>([])
  const [pregunta, setPregunta] = useState('')
  const [cargando, setCargando] = useState(false)

  const resumenFinanciero = `
    Ingresos totales: $${ingresos.toLocaleString()}
    Gastos totales: $${gastos.toLocaleString()}
    Saldo actual: $${(ingresos - gastos).toLocaleString()}
    Transacciones: ${transacciones.map(t =>
      `${t.tipo === 'ingreso' ? 'Ingreso' : 'Gasto'} | ${t.descripcion} | $${t.monto.toLocaleString()} | ${t.categoria}`
    ).join(' | ')}
  `

  const systemPrompt = `Eres un asistente financiero personal amigable y directo. 
  Analizas datos financieros y das consejos concretos en español, de forma concisa y práctica.
  Datos del usuario: ${resumenFinanciero}`

  async function handleEnviar() {
    if (!pregunta.trim() || cargando) return

    const nuevaMensaje: Mensaje = { rol: 'usuario', texto: pregunta }
    setMensajes(prev => [...prev, nuevaMensaje])
    setPregunta('')
    setCargando(true)

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              { role: 'user', parts: [{ text: systemPrompt }] },
              { role: 'model', parts: [{ text: 'Entendido, soy tu asistente financiero. ¿En qué te puedo ayudar?' }] },
              ...mensajes.map(m => ({
                role: m.rol === 'usuario' ? 'user' : 'model',
                parts: [{ text: m.texto }]
              })),
              { role: 'user', parts: [{ text: pregunta }] }
            ]
          }),
        }
      )

      const data = await response.json()
      const respuesta = data.candidates[0].content.parts[0].text
      setMensajes(prev => [...prev, { rol: 'asistente', texto: respuesta }])
    } catch (err) {
      console.error('Error:', err)
      setMensajes(prev => [...prev, {
        rol: 'asistente',
        texto: 'Hubo un error al conectar con el asistente.'
      }])
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex flex-col gap-4">
      <h2 className="text-base font-semibold text-white">🤖 Asistente financiero</h2>

      <div className="flex flex-col gap-3 min-h-48 max-h-80 overflow-y-auto">
        {mensajes.length === 0 && (
          <p className="text-sm text-slate-500 text-center mt-8">
            Pregúntame sobre tus finanzas — analizo tus gastos y te doy consejos personalizados.
          </p>
        )}
        {mensajes.map((m, i) => (
          <div
            key={i}
            className={`rounded-lg p-3 text-sm ${
              m.rol === 'usuario'
                ? 'bg-indigo-600 text-white self-end max-w-xs'
                : 'bg-slate-700 text-slate-200 self-start'
            }`}
          >
            {m.texto}
          </div>
        ))}
        {cargando && (
          <div className="bg-slate-700 rounded-lg p-3 text-sm text-slate-400 self-start">
            Analizando tus finanzas...
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="¿En qué estoy gastando más? ¿Voy a alcanzar mi objetivo?"
          value={pregunta}
          onChange={e => setPregunta(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleEnviar()}
          className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500"
        />
        <button
          onClick={handleEnviar}
          disabled={cargando}
          className="bg-indigo-500 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-indigo-600 disabled:opacity-50"
        >
          Enviar
        </button>
      </div>
    </div>
  )
}

export default AsistenteIA
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'
import type { Transaccion } from '../types'

interface Props {
  transacciones: Transaccion[]
}

const COLORES = ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6']

const ETIQUETAS: Record<string, string> = {
  alimentacion: 'Alimentación',
  transporte: 'Transporte',
  entretenimiento: 'Entretenimiento',
  salud: 'Salud',
  educacion: 'Educación',
  servicios: 'Servicios',
  otro: 'Otro',
}

function GraficaGastos({ transacciones }: Props) {
  const gastos = transacciones.filter(t => t.tipo === 'gasto')

  if (gastos.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-6 text-center text-gray-400 text-sm">
        No hay gastos para mostrar
      </div>
    )
  }

  const datos = gastos.reduce((acc, t) => {
    const existente = acc.find(d => d.name === t.categoria)
    if (existente) {
      existente.value += t.monto
    } else {
      acc.push({ name: t.categoria, value: t.monto })
    }
    return acc
  }, [] as { name: string; value: number }[])

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-lg font-medium mb-4">Gastos por categoría</h2>
      <PieChart width={480} height={320}>
        <Pie
          data={datos}
          cx={240}
          cy={150}
          outerRadius={110}
          innerRadius={55}
          dataKey="value"
          paddingAngle={3}
        >
          {datos.map((_, index) => (
            <Cell key={index} fill={COLORES[index % COLORES.length]} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) => `$${Number(value).toLocaleString()}`}
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '13px' }}
        />
        <Legend
          formatter={(value) => ETIQUETAS[value] ?? value}
          iconType="circle"
          iconSize={10}
          wrapperStyle={{ fontSize: '13px' }}
        />
      </PieChart>
    </div>
  )
}

export default GraficaGastos
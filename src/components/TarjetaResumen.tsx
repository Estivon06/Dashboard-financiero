import { LineChart, Line, ResponsiveContainer } from 'recharts'

interface Props {
  titulo: string
  valor: string
  cambio: string
  positivo: boolean
}

const datosDemo = [
  { v: 4 }, { v: 6 }, { v: 5 }, { v: 8 }, { v: 7 }, { v: 9 }, { v: 8 },
]

function TarjetaResumen({ titulo, valor, cambio, positivo }: Props) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 flex justify-between items-center">
      <div>
        <p className="text-sm text-slate-400 mb-1">{titulo}</p>
        <p className="text-2xl font-bold text-white">{valor}</p>
        <p className={`text-xs mt-1 ${positivo ? 'text-green-400' : 'text-red-400'}`}>
          {positivo ? '↑' : '↓'} {cambio}
        </p>
      </div>
      <div className="w-24 h-12">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={datosDemo}>
            <Line
              type="monotone"
              dataKey="v"
              stroke={positivo ? '#4ade80' : '#f87171'}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TarjetaResumen
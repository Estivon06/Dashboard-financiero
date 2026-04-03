import { useState, useEffect } from 'react'
import type { Transaccion } from './types'
import TarjetaResumen from './components/TarjetaResumen'
import FormularioTransaccion from './components/FormularioTransaccion'
import ListaTransacciones from './components/ListaTransacciones'
import GraficaGastos from './components/GraficaGastos'
import ObjetivoAhorro from './components/ObjetivoAhorro'
import AsistenteIA from './components/AsistenteIA'  

function App() {
  const [transacciones, setTransacciones] = useState<Transaccion[]>(() => {
  const guardadas = localStorage.getItem('transacciones')
  return guardadas ? JSON.parse(guardadas) : []
  })
  useEffect(() => {
  localStorage.setItem('transacciones', JSON.stringify(transacciones))}, [transacciones])



  function agregarTransaccion(nueva: Transaccion) {
    setTransacciones(prev => [nueva, ...prev])
  }

  const ingresos = transacciones
    .filter(t => t.tipo === 'ingreso')
    .reduce((acc, t) => acc + t.monto, 0)

  const gastos = transacciones
    .filter(t => t.tipo === 'gasto')
    .reduce((acc, t) => acc + t.monto, 0)

  const saldo = ingresos - gastos

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Dashboard Financiero
      </h1>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <TarjetaResumen
          titulo="Saldo total"
          valor={`$${saldo.toLocaleString()}`}
          cambio="actualizado ahora"
          positivo={saldo >= 0}
        />
        <TarjetaResumen
          titulo="Ingresos"
          valor={`$${ingresos.toLocaleString()}`}
          cambio="este mes"
          positivo={true}
        />
        <TarjetaResumen
          titulo="Gastos"
          valor={`$${gastos.toLocaleString()}`}
          cambio="este mes"
          positivo={false}
        />
      </div>
          <div className="grid grid-cols-2 gap-6">
      <FormularioTransaccion onAgregar={agregarTransaccion} />
      <ListaTransacciones transacciones={transacciones} />
    </div>

      <div className="mt-6 grid grid-cols-2 gap-6">
      <GraficaGastos transacciones={transacciones} />
      <ObjetivoAhorro ingresos={ingresos} gastos={gastos} />
    </div>

    <div className="mt-6">
      <AsistenteIA
        transacciones={transacciones}
        ingresos={ingresos}
        gastos={gastos}
      />
    </div>
    </div>
  )
}

export default App
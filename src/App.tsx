import { useState, useEffect } from 'react'
import type { Transaccion } from './types'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import TarjetaResumen from './components/TarjetaResumen'
import FormularioTransaccion from './components/FormularioTransaccion'
import ListaTransacciones from './components/ListaTransacciones'
import GraficaGastos from './components/GraficaGastos'
import ObjetivoAhorro from './components/ObjetivoAhorro'
import AsistenteIA from './components/AsistenteIA'
import NavTabs from './components/NavTabs'

function App() {
  const [pagina, setPagina] = useState('inicio')
  const [transacciones, setTransacciones] = useState<Transaccion[]>(() => {
    const guardadas = localStorage.getItem('transacciones')
    return guardadas ? JSON.parse(guardadas) : []
  })

  useEffect(() => {
    localStorage.setItem('transacciones', JSON.stringify(transacciones))
  }, [transacciones])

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
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar paginaActiva={pagina} setPagina={setPagina} />

      <div className="ml-16 flex-1 px-6 py-8 max-w-6xl mx-auto w-full">
        <Header paginaActiva={pagina} />
        <NavTabs paginaActiva={pagina} setPagina={setPagina} />

        {pagina === 'inicio' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <TarjetaResumen
                titulo="Saldo total"
                valor={`$${saldo.toLocaleString()}`}
                cambio="Actualizado ahora"
                positivo={saldo >= 0}
              />
              <TarjetaResumen
                titulo="Ingresos"
                valor={`$${ingresos.toLocaleString()}`}
                cambio="Este mes"
                positivo={true}
              />
              <TarjetaResumen
                titulo="Gastos"
                valor={`$${gastos.toLocaleString()}`}
                cambio="Este mes"
                positivo={false}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <FormularioTransaccion onAgregar={agregarTransaccion} />
              <ListaTransacciones transacciones={transacciones} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <GraficaGastos transacciones={transacciones} />
              <ObjetivoAhorro ingresos={ingresos} gastos={gastos} />
            </div>

            <div className="mb-6">
              <AsistenteIA
                transacciones={transacciones}
                ingresos={ingresos}
                gastos={gastos}
              />
            </div>
          </>
        )}

        {pagina === 'cuentas' && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
            Sección de cuentas — próximamente
          </div>
        )}

        {pagina === 'presupuesto' && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
            Sección de presupuesto — próximamente
          </div>
        )}

        {pagina === 'informes' && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
            Sección de informes — próximamente
          </div>
        )}

        {pagina === 'ajustes' && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
            Sección de ajustes — próximamente
          </div>
        )}

        {pagina === 'asistente' && (
          <AsistenteIA
            transacciones={transacciones}
            ingresos={ingresos}
            gastos={gastos}
          />
        )}
      </div>
    </div>
  )
}

export default App
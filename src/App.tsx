import TarjetaResumen from './components/TarjetaResumen'

function App() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Dashboard Financiero
      </h1>

      <div className="grid grid-cols-3 gap-4">
        <TarjetaResumen
          titulo="Saldo total"
          valor="$5.200.000"
          cambio="12% este mes"
          positivo={true}
        />
        <TarjetaResumen
          titulo="Ingresos"
          valor="$3.800.000"
          cambio="5% este mes"
          positivo={true}
        />
        <TarjetaResumen
          titulo="Gastos"
          valor="$1.450.000"
          cambio="8% este mes"
          positivo={false}
        />
      </div>
    </div>
  )
}

export default App
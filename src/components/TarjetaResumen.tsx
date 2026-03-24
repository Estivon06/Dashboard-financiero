interface Props {
  titulo: string
  valor: string
  cambio: string
  positivo: boolean
}

function TarjetaResumen({ titulo, valor, cambio, positivo }: Props) {
  return (
    <div className="bg-gray-100 rounded-lg p-4">
      <p className="text-sm text-gray-500">{titulo}</p>
      <p className="text-2xl font-medium mt-1">{valor}</p>
      <p className={`text-xs mt-2 ${positivo ? 'text-green-600' : 'text-red-500'}`}>
        {positivo ? '↑' : '↓'} {cambio}
      </p>
    </div>
  )
}

export default TarjetaResumen
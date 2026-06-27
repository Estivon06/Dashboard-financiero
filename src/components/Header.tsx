interface Props {
  paginaActiva: string
}

const titulos: Record<string, string> = {
  inicio: 'Dashboard Financiero',
  cuentas: 'Cuentas',
  presupuesto: 'Presupuesto',
  informes: 'Informes',
  ajustes: 'Ajustes',
}

function Header({ paginaActiva }: Props) {
  const ahora = new Date()
  const fecha = ahora.toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold text-gray-800">
        {titulos[paginaActiva]}
      </h1>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-500">
        <span>📅</span>
        <span>{fecha}</span>
      </div>
    </div>
  )
}

export default Header
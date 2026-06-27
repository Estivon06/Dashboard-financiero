interface Props {
  paginaActiva: string
  setPagina: (pagina: string) => void
}

const tabs = [
  { id: 'inicio', label: 'Inicio', icono: '🏠' },
  { id: 'cuentas', label: 'Cuentas', icono: '💳' },
  { id: 'presupuesto', label: 'Presupuesto', icono: '💰' },
  { id: 'informes', label: 'Informes', icono: '📊' },
  { id: 'asistente', label: 'Asistente', icono: '🤖' },
]

function NavTabs({ paginaActiva, setPagina }: Props) {
  return (
    <div className="flex gap-1 border-b border-gray-200 mb-6">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setPagina(tab.id)}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all border-b-2 -mb-px ${
            paginaActiva === tab.id
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <span>{tab.icono}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  )
}

export default NavTabs
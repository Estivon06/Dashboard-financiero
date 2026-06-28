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
    <div className="flex gap-1 border-b border-slate-700 mb-6">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setPagina(tab.id)}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all border-b-2 -mb-px ${
            paginaActiva === tab.id
              ? 'border-indigo-500 text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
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
interface Props {
  paginaActiva: string
  setPagina: (pagina: string) => void
}

function Sidebar({ paginaActiva, setPagina }: Props) {
  const items = [
    { id: 'inicio', icono: '🏠' },
    { id: 'cuentas', icono: '💳' },
    { id: 'presupuesto', icono: '💰' },
    { id: 'informes', icono: '📊' },
    { id: 'ajustes', icono: '⚙️' },
  ]

  return (
    <div className="fixed left-0 top-0 h-full w-14 bg-slate-800 border-r border-slate-700 flex flex-col items-center py-6 gap-6 z-10">
      <span className="text-2xl">🤖</span>
      <div className="flex flex-col gap-4 mt-4">
        {items.map(item => (
          <button
            key={item.id}
            onClick={() => setPagina(item.id)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${
              paginaActiva === item.id
                ? 'bg-indigo-500 shadow-md'
                : 'hover:bg-slate-700'
            }`}
          >
            {item.icono}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Sidebar
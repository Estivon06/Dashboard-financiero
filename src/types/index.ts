export interface Transaccion {
  id: string
  tipo: 'ingreso' | 'gasto'
  categoria: string
  descripcion: string
  monto: number
  fecha: string
}
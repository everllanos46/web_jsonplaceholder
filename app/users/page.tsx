import { obtenerUsuarios } from '../../lib/api'
import UsuarioListaCliente from '../../app/components/UsuarioListaCliente'

export default async function PaginaUsuarios() {
  const usuarios = await obtenerUsuarios()
  return (
    <section>
      <h1 className="text-xl font-bold mb-4">Usuarios</h1>
      <UsuarioListaCliente usuariosIniciales={usuarios} />
    </section>
  )
}
import { obtenerUsuarios } from '../../../lib/api'

export default async function UsuarioDetalle({ params }: { params: { id: string } }) {
  const usuarios = await obtenerUsuarios()
  const usuario = usuarios.find(u => u.id === Number(params.id))

  if (!usuario) {
    return (
      <p className="text-center text-red-600 font-semibold mt-6">
        Usuario no encontrado
      </p>
    )
  }

  return (
    <article className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">{usuario.name}</h1>
      
      <div className="space-y-2 text-gray-700">
        <p><span className="font-semibold">Username:</span> {usuario.username}</p>
        <p><span className="font-semibold">Email:</span> {usuario.email}</p>
        <p><span className="font-semibold">Teléfono:</span> {usuario.phone}</p>
        <p><span className="font-semibold">Sitio web:</span> {usuario.website}</p>
        <p>
          <span className="font-semibold">Dirección:</span> {usuario.address.street}, {usuario.address.city}
        </p>
      </div>

      <a
        href="/users"
        className="inline-block mt-6 text-blue-600 hover:text-blue-800 font-medium transition"
      >
        ← Volver
      </a>
    </article>
  )
}

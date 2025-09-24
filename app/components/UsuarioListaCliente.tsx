'use client'
import React, { useState } from 'react'
import type { Usuario } from '@/lib/tipos'

function UsuarioItem({ usuario }: { usuario: Usuario }) {
  return (
    <li className="p-3 border rounded-lg shadow-sm hover:shadow-md transition bg-white">
      <a href={`/users/${usuario.id}`} className="block text-blue-600 hover:text-blue-800 font-medium">
        {usuario.name}
      </a>
      <p className="text-sm text-gray-600">@{usuario.username} — {usuario.email}</p>
    </li>
  )
}

const UsuarioItemMemo = React.memo(UsuarioItem)

export default function UsuarioListaCliente({ usuariosIniciales }: { usuariosIniciales: Usuario[] }) {
  const [filtro, setFiltro] = useState('')

  const usuariosFiltrados = React.useMemo(() => {
    return usuariosIniciales.filter(u =>
      u.name.toLowerCase().includes(filtro.toLowerCase()) ||
      u.username.toLowerCase().includes(filtro.toLowerCase())
    )
  }, [usuariosIniciales, filtro])

  return (
    <div className="max-w-2xl mx-auto p-4">
      <input
        className="w-full border rounded-lg p-2 mb-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Filtrar por nombre o username"
        value={filtro}
        onChange={e => setFiltro(e.target.value)}
      />

      <ul className="space-y-2">
        {usuariosFiltrados.map(u => (
          <UsuarioItemMemo key={u.id} usuario={u} />
        ))}
      </ul>
    </div>
  )
}

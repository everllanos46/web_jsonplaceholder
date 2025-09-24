'use client'
import React, { useState } from 'react'
import type { Comentario } from '@/lib/tipos'

export default function ComentariosPostCliente({ comentariosIniciales }: { comentariosIniciales: Comentario[] }) {
  const [comentarios, setComentarios] = useState<Comentario[]>(comentariosIniciales)
  const [nombre, setNombre] = useState('')
  const [cuerpo, setCuerpo] = useState('')

  function agregarComentarioLocal(e: React.FormEvent) {
    e.preventDefault()
    const nuevo: Comentario = {
      postId: comentarios[0]?.postId ?? 0,
      id: Date.now(),
      name: nombre,
      email: `${nombre.replaceAll(' ','').toLowerCase()}@example.com`,
      body: cuerpo,
    }
    setComentarios(prev => [nuevo, ...prev])
    setNombre('')
    setCuerpo('')
  }

  return (
    <section>
      <form onSubmit={agregarComentarioLocal} className="mb-4 flex flex-col space-y-2">
        <input
          className="border p-1"
          placeholder="Nombre"
          value={nombre}
          onChange={e=>setNombre(e.target.value)}
          required
        />
        <textarea
          className="border p-1"
          placeholder="Comentario"
          value={cuerpo}
          onChange={e=>setCuerpo(e.target.value)}
          required
        />
        <button className="bg-blue-500 text-white px-2 py-1 rounded" type="submit">
          Añadir comentario (local)
        </button>
      </form>

      <div className="h-64 overflow-y-auto border rounded p-2">
        <ul className="space-y-2">
          {comentarios.map(c => (
            <li key={c.id} className="border p-2 rounded bg-white shadow-sm">
              <strong>{c.name}</strong> — <em>{c.email}</em>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

"use client"
import React, { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { obtenerPosts, obtenerComentariosPorPost } from "../../lib/api"
import type { Post, Comentario } from "../../lib/tipos"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import dynamic from "next/dynamic"
const PostDetalleCliente = dynamic(
  () => import("./[id]/page"),
  { 
    ssr: false,
    loading: () => <p>Cargando detalle...</p>
  }
)
export default function PaginaPosts() {
  const { data: posts, isLoading } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: obtenerPosts,
  })

  const [filtro, setFiltro] = useState("")
  const [orden, setOrden] = useState<"asc" | "desc">("asc")
  const [postSeleccionado, setPostSeleccionado] = useState<Post | null>(null)

  if (isLoading) return <p>Cargando...</p>
  if (!posts) return <p>No hay publicaciones</p>

  let postsFiltrados = posts.filter(p =>
    p.title.toLowerCase().includes(filtro.toLowerCase())
  )
  postsFiltrados.sort((a, b) =>
    orden === "asc"
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  )

  return (
    <section>
      <h1 className="text-xl font-bold mb-4">Publicaciones</h1>
      <input
        className="border p-1 mr-2"
        placeholder="Filtrar por título"
        value={filtro}
        onChange={e => setFiltro(e.target.value)}
      />
      <Button
        variant="default"
        onClick={() => setOrden(orden === "asc" ? "desc" : "asc")}
      >
        Orden: {orden}
      </Button>

      <ul className="mt-4 space-y-2">
        {postsFiltrados.map(p => (
          <li key={p.id}>
            <Button
              variant="outline"
              onClick={() => setPostSeleccionado(p)}
              className="w-full text-left justify-start"
            >
              {p.title}
            </Button>
          </li>
        ))}
      </ul>

      <Dialog open={!!postSeleccionado} onOpenChange={() => setPostSeleccionado(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{postSeleccionado?.title}</DialogTitle>
            <DialogDescription>
              {postSeleccionado?.body}
            </DialogDescription>
          </DialogHeader>

          {postSeleccionado && <PostDetalleCliente post={postSeleccionado} />}
        </DialogContent>
      </Dialog>
    </section>
  )
}

function Comentarios({ postId }: { postId: number }) {
  const { data: comentarios, isLoading } = useQuery<Comentario[]>({
    queryKey: ["comments", postId],
    queryFn: () => obtenerComentariosPorPost(postId),
  })

  if (isLoading) return <p>Cargando comentarios...</p>
  if (!comentarios) return <p>No hay comentarios</p>

  return (
    <ul className="mt-2 space-y-2">
      {comentarios.map(c => (
        <li key={c.id} className="border rounded p-2">
          <p className="font-semibold">{c.email}</p>
          <p>{c.body}</p>
        </li>
      ))}
    </ul>
  )
}

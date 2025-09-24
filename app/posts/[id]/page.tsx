"use client"
import { useQuery } from "@tanstack/react-query"
import { obtenerComentariosPorPost } from "@/lib/api"
import type { Post, Comentario } from "@/lib/tipos"
import ComentariosPostCliente from "@/app/components/ComentariosPostCliente"

export default function PostDetalleCliente({ post }: { post: Post }) {
  const { data: comentarios, isLoading } = useQuery<Comentario[]>({
    queryKey: ["comments", post.id],
    queryFn: () => obtenerComentariosPorPost(post.id),
  })

  return (
    <article>

      <h2 className="text-md font-semibold mt-4">Comentarios</h2>
      {isLoading ? (
        <p>Cargando comentarios...</p>
      ) : (
        comentarios && <ComentariosPostCliente comentariosIniciales={comentarios} />
      )}
    </article>
  )
}

import axios from 'axios'
import type { Usuario, Post, Comentario } from './tipos'

const BASE = 'https://jsonplaceholder.typicode.com'

export async function obtenerUsuarios(): Promise<Usuario[]> {
  const { data } = await axios.get<Usuario[]>(`${BASE}/users`)
  return data
}

export async function obtenerPosts(): Promise<Post[]> {
  const { data } = await axios.get<Post[]>(`${BASE}/posts`)
  return data
}

export async function obtenerComentariosPorPost(idPost: number): Promise<Comentario[]> {
  const { data } = await axios.get<Comentario[]>(`${BASE}/posts/${idPost}/comments`)
  return data
}
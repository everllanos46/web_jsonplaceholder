export interface Usuario {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
  address: {
    street: string
    city: string
  }
}

export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export interface Comentario {
  postId: number
  id: number
  name: string
  email: string
  body: string
}
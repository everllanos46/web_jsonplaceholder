export default function Home() {
  return (
    <div>
      <h1 className="text-xl font-bold">Bienvenido</h1>
      <p>Visita <a href="/users" className="text-blue-600">Usuarios</a> o <a href="/posts" className="text-blue-600">Publicaciones</a></p>
    </div>
  )
}
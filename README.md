# Proyecto Next.js 14 + React 18 + TypeScript + TanStack Query

Aplicación de ejemplo que consume la API de JSONPlaceholder y muestra usuarios, publicaciones y comentarios, utilizando las últimas features de **Next.js 14** junto con **React Query** y **ShadCN/UI**.

---

## 1. Tecnologías principales

- **Next.js 14 (App Router)** → aprovecha Server Components y SSR.  
- **React 18** → componentes cliente y servidor.  
- **TypeScript** → tipado estricto (`Post`, `Comentario`, `Usuario`).  
- **TanStack Query (React Query)** → manejo de fetch, caché y estados de carga.  
- **Tailwind CSS** → estilos base.  
- **ShadCN/UI** → componentes UI personalizables (botón, modal/dialog).  

---

## 2. Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Levantar el servidor en modo desarrollo
npm run dev
```

---

## 3. Arquitectura y Decisiones Técnicas  

### 3.1 Server Components / SSR  
Se usaron **Server Components** en la ruta `/posts/[id]` (detalle de publicación).  
**Beneficios:**  
- Los datos del post y comentarios iniciales se obtienen en el servidor.  
- Mejor SEO y tiempos de carga más rápidos.  
- El cliente recibe HTML ya renderizado y se hidrata después.  

En la página `/posts` (listado), se optó por **React Query** y un **Client Component**, ya que incluye:  
- Filtrado.  
- Ordenamiento.  
- Apertura de modal dinámico.  

---

### 3.2 Organización de la carpeta `/app`  

```
/app
 ├── layout.tsx         # Layout principal
 ├── page.tsx           # Home
 ├── posts/
 │    ├── page.tsx      # Listado de posts (Cliente + React Query)
 │    └── [id]/page.tsx # Detalle de post (Server Component)
 ├── components/
 │    ├── ComentariosPostCliente.tsx # Cliente: añadir comentarios locales
 │    └── ...
/lib
 ├── api.ts             # Fetch a JSONPlaceholder
 ├── tipos.ts           # Interfaces TypeScript (Post, Comentario, User)
```

---

### 3.3 React Query  

En `/posts/page.tsx` se usa **TanStack Query** para el listado de posts:  

```tsx
const { data: posts, isLoading } = useQuery<Post[]>({
  queryKey: ["posts"],
  queryFn: obtenerPosts,
})
```

### 3.4 Integración de ShadCN/UI  

Para mejorar la UI se integraron componentes de **ShadCN**:  
- Botones estilizados.  
- Un **modal (Dialog)** para mostrar el detalle de un post sin cambiar de página.  

'use client'
import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

export default function Providers({ children }: { children: React.ReactNode }) {
  const [clienteConsulta] = React.useState(() => new QueryClient())
  return <QueryClientProvider client={clienteConsulta}>{children}</QueryClientProvider>
}
import './globals.css' 
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Mi Tarea MVC - Next.js + Supabase',
  description: 'Aplicación siguiendo el patrón Modelo-Vista-Controlador',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

/**
 * Cartão reutilizável para agrupar conteúdo das seções.
 * A aparência é definida pela classe CSS informada pelo componente pai.
 */
export default function Card({ children, className = '' }: CardProps) {
  return <article className={className}>{children}</article>
}

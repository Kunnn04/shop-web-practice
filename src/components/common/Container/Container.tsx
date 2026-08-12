import type { ReactNode } from 'react'
import './Container.css'

type ContainerProps = {
  children: ReactNode
  className?: string
}

export function Container({ children, className }: ContainerProps) {
  const classes = ['container', className].filter(Boolean).join(' ')

  return <div className={classes}>{children}</div>
}

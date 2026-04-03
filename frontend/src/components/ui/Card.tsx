import React from 'react'

export default function Card({
  children,
  className,
  ...rest
}: {
  children: React.ReactNode
  className?: string
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`card ${className ?? ''}`} {...rest}>
      <div className="cardInner">{children}</div>
    </div>
  )
}


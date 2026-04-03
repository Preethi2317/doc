import React from 'react'

type ButtonVariant = 'primary' | 'ghost' | 'danger'

export default function Button({
  variant = 'primary',
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}) {
  const variantClass =
    variant === 'primary'
      ? 'btnPrimary'
      : variant === 'danger'
        ? 'btnDanger'
        : 'btnGhost'

  return (
    <button
      {...props}
      className={`btn ${variantClass} ${className ?? ''}`}
    />
  )
}


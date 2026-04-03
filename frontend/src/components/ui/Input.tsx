import React from 'react'

type Props = {
  label?: string
  error?: string
} & React.InputHTMLAttributes<HTMLInputElement>

export default function Input({ label, error, id, ...props }: Props) {
  const inputId = id ?? props.name ?? undefined

  return (
    <div className="field">
      {label ? (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      ) : null}
      <input id={inputId} className="input" {...props} />
      {error ? <div className="helpError">{error}</div> : null}
    </div>
  )
}


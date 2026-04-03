export default function Spinner({ label }: { label?: string }) {
  return (
    <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
      <div className="spinner" />
      {label ? (
        <span className="muted" style={{ fontWeight: 800 }}>
          {label}
        </span>
      ) : null}
    </div>
  )
}


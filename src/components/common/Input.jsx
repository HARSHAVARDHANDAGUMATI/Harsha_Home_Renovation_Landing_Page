export default function Input({ label, error, className = '', ...props }) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={props.id || props.name}>{label}</label>
      <input id={props.id || props.name} {...props} />
      {error ? <span className="error-text">{error}</span> : null}
    </div>
  )
}

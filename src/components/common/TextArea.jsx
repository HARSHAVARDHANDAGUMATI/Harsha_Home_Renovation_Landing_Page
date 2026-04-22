export default function TextArea({ label, error, className = '', ...props }) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={props.id || props.name}>{label}</label>
      <textarea id={props.id || props.name} {...props} />
      {error ? <span className="error-text">{error}</span> : null}
    </div>
  )
}

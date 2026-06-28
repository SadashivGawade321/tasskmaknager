export function Input({
  label,
  error,
  id,
  as: Tag = 'input',
  className = '',
  ...props
}) {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
        </label>
      )}
      <Tag
        id={id}
        className={`input ${error ? 'input-error' : ''} ${className}`}
        {...props}
      />
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
}

export function Select({ label, error, id, options = [], className = '', ...props }) {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
        </label>
      )}
      <select id={id} className={`input ${error ? 'input-error' : ''} ${className}`} {...props}>
        {options.map((opt) =>
          typeof opt === 'string' ? (
            <option key={opt} value={opt}>{opt}</option>
          ) : (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          )
        )}
      </select>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

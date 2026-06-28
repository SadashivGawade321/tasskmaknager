export function Button({
  children,
  variant = 'default',
  size = 'md',
  icon,
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
  ...props
}) {
  const variantClass = {
    default: 'btn',
    primary: 'btn btn-primary',
    danger: 'btn btn-danger',
    success: 'btn btn-success',
    blue: 'btn btn-blue',
    ghost: 'btn btn-ghost',
  }[variant] || 'btn';

  const sizeClass = { sm: 'btn-sm', lg: 'btn-lg', icon: 'btn-icon' }[size] || '';

  return (
    <button
      type={type}
      className={`${variantClass} ${sizeClass} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading ? <span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> : icon}
      {children}
    </button>
  );
}

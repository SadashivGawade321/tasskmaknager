export function Tooltip({ children, label }) {
  return (
    <div className="tooltip-wrapper">
      {children}
      <span className="tooltip" role="tooltip">{label}</span>
    </div>
  );
}

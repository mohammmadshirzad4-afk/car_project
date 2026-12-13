export default function Badge({ children, className = "" }) {
  return <span className={`availability ${className}`.trim()}>{children}</span>;
}

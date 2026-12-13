export default function Container({ as: Component = "div", className = "", children, ...props }) {
  return (
    <Component className={`wrap ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}

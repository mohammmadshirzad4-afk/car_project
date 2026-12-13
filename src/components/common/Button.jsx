export default function Button({
  as: Component = "button",
  className = "button button-dark",
  children,
  ...props
}) {
  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}

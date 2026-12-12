export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  const sizeClass = size && size !== "md" ? `btn-${size}` : "";
  const classes = ["btn", `btn-${variant}`, sizeClass, className].filter(Boolean).join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

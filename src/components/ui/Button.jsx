import Link from "next/link";

export function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  className = "",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-body rounded-full transition-all duration-300 active:scale-95 cursor-pointer";

  const variants = {
    primary:
      "btn-explore bg-sunrise-yellow text-midnight-black font-bold ",
    secondary:
      "btn-destinations bg-midnight-black text-sand-cream font-semibold border border-current/15 hover:border-sunrise-yellow/60 ",
    dark:
      "btn-destinations bg-midnight-black text-sand-cream font-semibold border border-current/15 hover:border-sunrise-yellow/60 ",
    outline:
      "btn-plan bg-transparent border-2 border-savannah-gold text-midnight-black font-bold hover:bg-savannah-gold/15 hover:border-sunset-orange",
    danger:
      "bg-crane-red text-sand-cream font-bold editorial-shadow ",
    crane:
      "bg-crane-red text-sand-cream font-bold editorial-shadow ",
    ghost:
      "text-safari-brown font-semibold hover:text-sunset-orange hover:bg-savannah-gold/15",
  };

  const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-7 py-3 text-base",
    lg: "px-9 py-3.5 text-lg",
  };

  const variantClasses = variants[variant] || variants.primary;
  const sizeClasses = sizes[size] || sizes.md;
  const classes = `${baseStyles} ${variantClasses} ${sizeClasses} ${className}`;

  if (to) {
    return (
      <Link href={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

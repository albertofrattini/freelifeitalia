type BadgeProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent";
};

export default function Badge({ children, variant = "primary" }: BadgeProps) {
  const variants = {
    primary: "bg-primary-light text-primary-dark",
    secondary: "bg-secondary-light text-secondary-dark",
    accent: "bg-accent-light text-foreground",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${variants[variant]}`}
    >
      {children}
    </span>
  );
}

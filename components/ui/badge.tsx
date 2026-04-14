export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">{children}</span>;
}

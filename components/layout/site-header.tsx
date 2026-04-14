import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold">PrecificaAI</Link>
        <nav className="flex gap-6 text-sm text-muted-foreground">
          <Link href="/#recursos">Recursos</Link>
          <Link href="/pricing">Planos</Link>
          <Link href="/login">Entrar</Link>
        </nav>
      </div>
    </header>
  );
}

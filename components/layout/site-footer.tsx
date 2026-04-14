export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} PrecificaAI • Precificação inteligente para marketplaces.
    </footer>
  );
}

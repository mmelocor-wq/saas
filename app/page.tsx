import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = ["Preço mínimo sustentável", "Simulador multi-canal", "Alertas inteligentes", "Histórico e relatórios"];

export default function HomePage() {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-6xl space-y-16 px-4 py-14">
        <section className="space-y-6 text-center">
          <Badge>Nova geração de precificação</Badge>
          <h1 className="text-5xl font-bold tracking-tight">Pare de perder lucro em marketplaces.</h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">O PrecificaAI calcula preço ideal, margem real e melhor canal para vender com segurança.</p>
          <div className="flex justify-center gap-3">
            <Link className="rounded-xl bg-primary px-5 py-3 text-primary-foreground" href="/register">Começar grátis</Link>
            <Link className="rounded-xl border border-border px-5 py-3" href="/pricing">Ver planos</Link>
          </div>
        </section>

        <section id="recursos" className="grid gap-4 md:grid-cols-2">
          {features.map((item) => (
            <Card key={item}><h3 className="font-semibold">{item}</h3><p className="text-sm text-muted-foreground">Estratégias profissionais para vendedores de Shopee, Mercado Livre, Amazon e loja própria.</p></Card>
          ))}
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="mb-2 text-lg font-semibold">Sem controle</h3>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground"><li>Preço definido no achismo</li><li>Margem instável</li><li>Taxas escondidas</li></ul>
          </Card>
          <Card>
            <h3 className="mb-2 text-lg font-semibold">Com PrecificaAI</h3>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground"><li>Preço ideal com estratégia</li><li>Lucro líquido real</li><li>Comparação por canal</li></ul>
          </Card>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

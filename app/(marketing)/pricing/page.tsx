import { Card } from "@/components/ui/card";

const plans = [
  { name: "Free", price: "R$0", desc: "Até 20 produtos e simulações limitadas." },
  { name: "Pro", price: "R$79", desc: "Histórico ilimitado e relatórios completos." },
  { name: "Business", price: "R$199", desc: "Múltiplos usuários e recursos avançados." }
];

export default function PricingPage() {
  return (
    <main className="mx-auto grid max-w-5xl gap-4 px-4 py-14 md:grid-cols-3">
      {plans.map((plan) => (
        <Card key={plan.name}><h2 className="text-xl font-semibold">{plan.name}</h2><p className="my-3 text-3xl font-bold">{plan.price}<span className="text-sm font-normal">/mês</span></p><p className="text-sm text-muted-foreground">{plan.desc}</p></Card>
      ))}
    </main>
  );
}

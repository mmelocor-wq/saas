import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/session";
import { ProfitChart } from "@/components/charts/profit-chart";

export default async function DashboardPage() {
  const user = await requireAuth();
  const [products, simulations] = await Promise.all([
    prisma.product.findMany({ where: { userId: user.id } }),
    prisma.pricingSimulation.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 8 })
  ]);

  const totalProducts = products.length;
  const avgMargin = simulations.length ? simulations.reduce((acc, s) => acc + Number(s.netMarginPct), 0) / simulations.length : 0;
  const avgProfit = simulations.length ? simulations.reduce((acc, s) => acc + Number(s.netProfit), 0) / simulations.length : 0;
  const lowMargin = simulations.filter((s) => Number(s.netMarginPct) < 8).length;
  const inLoss = simulations.filter((s) => Number(s.netProfit) < 0).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-5">
        <Card><p className="text-sm text-muted-foreground">Produtos</p><p className="text-2xl font-bold">{totalProducts}</p></Card>
        <Card><p className="text-sm text-muted-foreground">Lucro médio</p><p className="text-2xl font-bold">R$ {avgProfit.toFixed(2)}</p></Card>
        <Card><p className="text-sm text-muted-foreground">Margem média</p><p className="text-2xl font-bold">{avgMargin.toFixed(1)}%</p></Card>
        <Card><p className="text-sm text-muted-foreground">Margem baixa</p><p className="text-2xl font-bold">{lowMargin}</p></Card>
        <Card><p className="text-sm text-muted-foreground">Prejuízo</p><p className="text-2xl font-bold">{inLoss}</p></Card>
      </div>
      <Card>
        <h3 className="mb-4 text-lg font-semibold">Lucratividade recente</h3>
        <ProfitChart data={simulations.map((s, i) => ({ name: `${i + 1}`, profit: Number(s.netProfit) }))} />
      </Card>
      <Card>
        <h3 className="mb-3 text-lg font-semibold">Cálculos recentes</h3>
        <div className="space-y-2 text-sm">
          {simulations.length === 0 && <p className="text-muted-foreground">Nenhuma simulação ainda.</p>}
          {simulations.map((s) => <div key={s.id} className="flex justify-between rounded-lg border p-2"><span>{s.channel}</span><span>R$ {Number(s.suggestedPrice).toFixed(2)}</span></div>)}
        </div>
      </Card>
    </div>
  );
}

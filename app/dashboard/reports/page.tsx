import Link from "next/link";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/session";

export default async function ReportsPage() {
  const user = await requireAuth();
  const sims = await prisma.pricingSimulation.findMany({ where: { userId: user.id } });
  const sortedProfit = [...sims].sort((a, b) => Number(b.netProfit) - Number(a.netProfit)).slice(0, 5);
  const sortedMargin = [...sims].sort((a, b) => Number(a.netMarginPct) - Number(b.netMarginPct)).slice(0, 5);

  return (
    <div className="space-y-4">
      <Card><h1 className="text-xl font-semibold">Relatórios</h1><p className="text-sm text-muted-foreground">Produtos mais lucrativos e menor margem.</p><Link href="/api/export/csv" className="mt-3 inline-block text-sm text-primary">Exportar CSV</Link></Card>
      <Card><h2 className="mb-2 font-semibold">Top lucrativos</h2>{sortedProfit.map((x) => <p key={x.id} className="text-sm">{x.channel} • R$ {Number(x.netProfit).toFixed(2)}</p>)}</Card>
      <Card><h2 className="mb-2 font-semibold">Menor margem</h2>{sortedMargin.map((x) => <p key={x.id} className="text-sm">{x.channel} • {Number(x.netMarginPct).toFixed(2)}%</p>)}</Card>
    </div>
  );
}

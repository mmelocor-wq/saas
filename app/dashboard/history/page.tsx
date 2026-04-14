import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/session";
import { Card } from "@/components/ui/card";

export default async function HistoryPage() {
  const user = await requireAuth();
  const history = await prisma.pricingSimulation.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 100 });

  return (
    <Card>
      <h1 className="mb-4 text-xl font-semibold">Histórico de simulações</h1>
      <div className="space-y-2 text-sm">
        {history.length === 0 && <p className="text-muted-foreground">Sem simulações salvas ainda.</p>}
        {history.map((h) => (
          <div key={h.id} className="grid grid-cols-4 rounded-lg border p-2">
            <span>{h.channel}</span><span>Preço R$ {Number(h.suggestedPrice).toFixed(2)}</span><span>Lucro R$ {Number(h.netProfit).toFixed(2)}</span><span>Margem {Number(h.netMarginPct).toFixed(2)}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

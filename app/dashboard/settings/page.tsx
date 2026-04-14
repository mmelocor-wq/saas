import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/session";
import { Card } from "@/components/ui/card";

export default async function SettingsPage() {
  const user = await requireAuth();
  const settings = await prisma.userSettings.findUnique({ where: { userId: user.id } });

  return (
    <Card>
      <h1 className="mb-4 text-xl font-semibold">Preferências da conta</h1>
      <div className="space-y-2 text-sm">
        <p>Loja: {settings?.storeName ?? "Não definido"}</p>
        <p>Margem alvo: {String(settings?.targetMarginPct ?? 20)}%</p>
        <p>Moeda: {settings?.currency ?? "BRL"}</p>
        <p>Canais: {settings?.salesChannels.join(", ") || "Shopee"}</p>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">(Tela preparada para edição em próximas iterações.)</p>
    </Card>
  );
}

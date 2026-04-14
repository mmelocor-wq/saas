import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/session";

export async function GET() {
  const user = await requireAuth();
  const products = await prisma.product.findMany({ where: { userId: user.id } });
  const header = "nome,sku,canal,categoria,custo, margem_desejada\n";
  const lines = products.map((p) => `${p.name},${p.sku},${p.saleChannel},${p.category},${p.productCost},${p.desiredMarginPct}`).join("\n");
  return new Response(header + lines, {
    headers: {
      "content-type": "text/csv",
      "content-disposition": "attachment; filename=relatorio-precificaai.csv"
    }
  });
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/session";
import { pricingInputSchema } from "@/lib/validations/pricing";

export async function GET(req: Request) {
  const user = await requireAuth();
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q") || "";
  const channel = searchParams.get("channel") || undefined;
  const category = searchParams.get("category") || undefined;

  const items = await prisma.product.findMany({
    where: {
      userId: user.id,
      AND: [
        { OR: [{ name: { contains: query, mode: "insensitive" } }, { sku: { contains: query, mode: "insensitive" } }] },
        channel ? { saleChannel: channel } : {},
        category ? { category } : {}
      ]
    },
    orderBy: { updatedAt: "desc" }
  });

  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const user = await requireAuth();
  const parsed = pricingInputSchema.parse(await req.json());
  const { strategyMode: _strategyMode, ...data } = parsed;
  const created = await prisma.product.create({
    data: {
      userId: user.id,
      ...data
    }
  });
  return NextResponse.json(created);
}

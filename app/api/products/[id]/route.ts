import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/session";
import { pricingInputSchema } from "@/lib/validations/pricing";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await requireAuth();
  const parsed = pricingInputSchema.partial().parse(await req.json());
  const { strategyMode: _strategyMode, ...rest } = parsed;
  const updated = await prisma.product.update({ where: { id: params.id, userId: user.id }, data: rest });
  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const user = await requireAuth();
  await prisma.product.delete({ where: { id: params.id, userId: user.id } });
  return NextResponse.json({ ok: true });
}

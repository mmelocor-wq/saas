import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/session";
import { pricingInputSchema } from "@/lib/validations/pricing";
import { computePricing, getAlerts } from "@/lib/services/pricing-engine";

export async function GET() {
  const user = await requireAuth();
  const data = await prisma.pricingSimulation.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 50 });
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const user = await requireAuth();
  const parsed = pricingInputSchema.parse(await req.json());
  const result = computePricing(parsed);
  const alerts = getAlerts(parsed, result.netMargin);

  const simulation = await prisma.pricingSimulation.create({
    data: {
      userId: user.id,
      strategyMode: parsed.strategyMode,
      channel: parsed.saleChannel,
      suggestedPrice: result.idealPrice,
      minimumPrice: result.minimumPrice,
      netProfit: result.netProfit,
      netMarginPct: result.netMargin,
      totalCosts: result.totalCost,
      productSnapshot: parsed,
      alerts
    }
  });
  return NextResponse.json({ simulation, result, alerts });
}

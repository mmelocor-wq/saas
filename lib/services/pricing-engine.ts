import { PricingInput } from "@/lib/validations/pricing";

type Result = {
  totalCost: number;
  minimumPrice: number;
  idealPrice: number;
  grossProfit: number;
  netProfit: number;
  grossMargin: number;
  netMargin: number;
  markup: number;
  breakEven: number;
  lossAlert: boolean;
  recommendation: string;
  totalFees: number;
};

const strategyMultiplier = {
  AGRESSIVO: 0.97,
  EQUILIBRADO: 1,
  PREMIUM: 1.06
} as const;

const pct = (v: number) => v / 100;

export function computePricing(input: PricingInput): Result {
  const baseCost = input.productCost + input.shippingCost + input.packagingCost + input.operationalCost + input.cashback;
  const rate = pct(input.taxPercent + input.marketplaceFeePct + input.commissionPct + input.adsPct + input.discountPct + input.returnRatePct);
  const minimumPrice = (baseCost + input.fixedFee) / Math.max(1 - rate, 0.05);
  const targetMargin = pct(input.desiredMarginPct);
  const rawIdeal = (baseCost + input.fixedFee) / Math.max(1 - rate - targetMargin, 0.05);
  const idealPrice = rawIdeal * strategyMultiplier[input.strategyMode];
  const variableFees = idealPrice * rate;
  const totalFees = variableFees + input.fixedFee;
  const grossProfit = idealPrice - baseCost;
  const netProfit = idealPrice - baseCost - totalFees;
  const grossMargin = (grossProfit / idealPrice) * 100;
  const netMargin = (netProfit / idealPrice) * 100;
  const markup = ((idealPrice - baseCost) / Math.max(baseCost, 0.01)) * 100;
  const breakEven = minimumPrice;
  const lossAlert = netProfit < 0;

  let recommendation = "Preço equilibrado para sustentar margem e competitividade.";
  if (input.competitorPrice && idealPrice > input.competitorPrice * 1.08) recommendation = "Preço acima da concorrência. Revise taxas e custo de aquisição.";
  if (input.competitorPrice && idealPrice < input.competitorPrice * 0.92) recommendation = "Preço agressivo. Excelente para giro, monitore margem.";
  if (lossAlert) recommendation = "Alerta de prejuízo: ajuste custos, taxas ou margem alvo.";

  return { totalCost: baseCost, minimumPrice, idealPrice, grossProfit, netProfit, grossMargin, netMargin, markup, breakEven, lossAlert, recommendation, totalFees };
}

export function getAlerts(input: PricingInput, netMargin: number) {
  const alerts: string[] = [];
  if (netMargin < 8) alerts.push("Margem líquida muito baixa");
  if (input.shippingCost > input.productCost * 0.35) alerts.push("Frete acima do ideal");
  if (input.discountPct > 15) alerts.push("Desconto acima de 15% pode corroer lucro");
  if (input.marketplaceFeePct + input.commissionPct > 25) alerts.push("Taxas de canal muito pesadas");
  return alerts;
}

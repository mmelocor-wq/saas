import { z } from "zod";

export const pricingInputSchema = z.object({
  name: z.string().min(2),
  sku: z.string().min(2),
  category: z.string().min(2),
  saleChannel: z.string().min(2),
  productCost: z.coerce.number().min(0),
  shippingCost: z.coerce.number().min(0),
  packagingCost: z.coerce.number().min(0),
  operationalCost: z.coerce.number().min(0),
  taxPercent: z.coerce.number().min(0),
  marketplaceFeePct: z.coerce.number().min(0),
  fixedFee: z.coerce.number().min(0),
  commissionPct: z.coerce.number().min(0),
  adsPct: z.coerce.number().min(0),
  discountPct: z.coerce.number().min(0),
  cashback: z.coerce.number().min(0),
  returnRatePct: z.coerce.number().min(0),
  desiredMarginPct: z.coerce.number().min(0).max(95),
  competitorPrice: z.coerce.number().optional(),
  notes: z.string().optional(),
  strategyMode: z.enum(["AGRESSIVO", "EQUILIBRADO", "PREMIUM"]).default("EQUILIBRADO")
});

export type PricingInput = z.infer<typeof pricingInputSchema>;

"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { pricingInputSchema, type PricingInput } from "@/lib/validations/pricing";
import { computePricing } from "@/lib/services/pricing-engine";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const presets = [
  { name: "Shopee", fee: 14, fixed: 4, ads: 6, tax: 8 },
  { name: "Mercado Livre", fee: 16, fixed: 6, ads: 5, tax: 8 },
  { name: "Amazon", fee: 17, fixed: 3, ads: 4, tax: 8 },
  { name: "Loja própria", fee: 4, fixed: 1, ads: 8, tax: 7 }
];

export function PricingForm() {
  const [saved, setSaved] = useState(false);
  const form = useForm<PricingInput>({
    resolver: zodResolver(pricingInputSchema),
    defaultValues: {
      name: "", sku: "", category: "", saleChannel: "Shopee", productCost: 50, shippingCost: 12,
      packagingCost: 2, operationalCost: 4, taxPercent: 8, marketplaceFeePct: 14, fixedFee: 4, commissionPct: 0,
      adsPct: 5, discountPct: 5, cashback: 0, returnRatePct: 3, desiredMarginPct: 20, competitorPrice: 120,
      notes: "", strategyMode: "EQUILIBRADO"
    }
  });

  const values = form.watch();
  const result = useMemo(() => computePricing(values), [values]);

  const byChannel = presets.map((p) => {
    const sim = computePricing({ ...values, saleChannel: p.name, marketplaceFeePct: p.fee, fixedFee: p.fixed, adsPct: p.ads, taxPercent: p.tax });
    return { channel: p.name, price: sim.idealPrice, margin: sim.netMargin, profit: sim.netProfit, fees: sim.totalFees };
  });

  const saveSimulation = form.handleSubmit(async (payload) => {
    const res = await fetch("/api/simulations", { method: "POST", body: JSON.stringify(payload) });
    setSaved(res.ok);
  });

  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <Card>
        <h2 className="mb-4 text-xl font-semibold">Nova simulação</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {Object.entries(values).filter(([k]) => !["notes", "strategyMode"].includes(k)).map(([key]) => (
            <Input key={key} placeholder={key} {...form.register(key as keyof PricingInput, { valueAsNumber: key.includes("Cost") || key.includes("Pct") || key === "cashback" || key === "competitorPrice" || key === "fixedFee" })} />
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <select className="rounded-xl border bg-background px-3" {...form.register("strategyMode")}>
            <option value="AGRESSIVO">Agressivo</option><option value="EQUILIBRADO">Equilibrado</option><option value="PREMIUM">Premium</option>
          </select>
          <Button onClick={saveSimulation} type="button">Salvar simulação</Button>
          {saved && <span className="text-sm text-emerald-500">Salvo!</span>}
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold">Resultados</h3>
        <ul className="mt-3 space-y-2 text-sm">
          <li>Custo total: R$ {result.totalCost.toFixed(2)}</li>
          <li>Preço mínimo: R$ {result.minimumPrice.toFixed(2)}</li>
          <li>Preço ideal: R$ {result.idealPrice.toFixed(2)}</li>
          <li>Lucro líquido: R$ {result.netProfit.toFixed(2)}</li>
          <li>Margem líquida: {result.netMargin.toFixed(2)}%</li>
          <li>Markup: {result.markup.toFixed(2)}%</li>
          <li>Break-even: R$ {result.breakEven.toFixed(2)}</li>
          <li>Recomendação: {result.recommendation}</li>
        </ul>
      </Card>

      <Card className="lg:col-span-2">
        <h3 className="mb-3 font-semibold">Simulador multi-canal</h3>
        <div className="grid gap-3 md:grid-cols-4">
          {byChannel.map((item) => (
            <div key={item.channel} className="rounded-xl border p-3 text-sm">
              <p className="font-medium">{item.channel}</p>
              <p>Preço: R$ {item.price.toFixed(2)}</p>
              <p>Lucro: R$ {item.profit.toFixed(2)}</p>
              <p>Margem: {item.margin.toFixed(1)}%</p>
              <p>Taxas: R$ {item.fees.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

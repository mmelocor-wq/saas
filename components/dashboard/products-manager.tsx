"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

type Product = { id: string; name: string; sku: string; category: string; saleChannel: string; productCost: number; desiredMarginPct: number };

const initial = { name: "", sku: "", category: "", saleChannel: "Shopee", productCost: 0, shippingCost: 0, packagingCost: 0, operationalCost: 0, taxPercent: 0, marketplaceFeePct: 0, fixedFee: 0, commissionPct: 0, adsPct: 0, discountPct: 0, cashback: 0, returnRatePct: 0, desiredMarginPct: 20, competitorPrice: 0, notes: "", strategyMode: "EQUILIBRADO" };

export function ProductsManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [q, setQ] = useState("");
  const [form, setForm] = useState(initial);

  const load = async () => {
    const res = await fetch(`/api/products?q=${encodeURIComponent(q)}`);
    setProducts(await res.json());
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    await fetch("/api/products", { method: "POST", body: JSON.stringify(form) });
    setForm(initial);
    load();
  };

  const remove = async (id: string) => {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    load();
  };

  const duplicate = async (id: string) => {
    const original = products.find((p) => p.id === id);
    if (!original) return;
    await fetch("/api/products", { method: "POST", body: JSON.stringify({ ...initial, ...original, sku: `${original.sku}-COPY` }) });
    load();
  };

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Novo produto</h2>
        <div className="grid gap-2 md:grid-cols-4">
          <Input placeholder="Nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input placeholder="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
          <Input placeholder="Categoria" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <Input placeholder="Canal" value={form.saleChannel} onChange={(e) => setForm({ ...form, saleChannel: e.target.value })} />
        </div>
        <Button className="mt-3" onClick={create}>Cadastrar</Button>
      </Card>

      <Card>
        <div className="mb-3 flex gap-2"><Input placeholder="Buscar por nome/SKU" value={q} onChange={(e) => setQ(e.target.value)} /><Button onClick={load}>Buscar</Button></div>
        <div className="space-y-2">
          {products.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-lg border p-2 text-sm">
              <div><p className="font-medium">{p.name}</p><p className="text-muted-foreground">{p.sku} • {p.saleChannel}</p></div>
              <div className="flex gap-2"><Button className="h-8 px-3" onClick={() => duplicate(p.id)}>Duplicar</Button><Button className="h-8 bg-red-600 px-3" onClick={() => remove(p.id)}>Excluir</Button></div>
            </div>
          ))}
          {products.length === 0 && <p className="text-sm text-muted-foreground">Nenhum produto encontrado.</p>}
        </div>
      </Card>
    </div>
  );
}

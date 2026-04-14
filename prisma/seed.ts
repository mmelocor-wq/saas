import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("123456", 10);
  const user = await prisma.user.upsert({
    where: { email: "demo@precificaai.com" },
    update: {},
    create: {
      name: "Usuário Demo",
      email: "demo@precificaai.com",
      passwordHash,
      settings: {
        create: {
          storeName: "Loja Demo",
          targetMarginPct: 20,
          currency: "BRL",
          salesChannels: ["Shopee", "Mercado Livre", "Amazon", "Loja própria"],
          onboardingDone: true,
          commonCosts: { embalagem: 2, operacional: 4 }
        }
      },
      subscriptions: { create: { plan: "PRO", status: "active" } }
    }
  });

  const profiles = [
    { name: "Shopee", channelKey: "SHOPEE", feePercent: 14, fixedFee: 4, adsPercent: 6, taxPercent: 8 },
    { name: "Mercado Livre", channelKey: "MERCADO_LIVRE", feePercent: 16, fixedFee: 6, adsPercent: 5, taxPercent: 8 },
    { name: "Amazon", channelKey: "AMAZON", feePercent: 17, fixedFee: 3, adsPercent: 4, taxPercent: 8 },
    { name: "Loja própria", channelKey: "LOJA_PROPRIA", feePercent: 4, fixedFee: 1, adsPercent: 8, taxPercent: 7 }
  ];

  for (const p of profiles) {
    await prisma.marketplaceProfile.upsert({
      where: { id: `${user.id}-${p.channelKey}` },
      update: {},
      create: { id: `${user.id}-${p.channelKey}`, userId: user.id, ...p }
    });
  }

  await prisma.pricingStrategy.createMany({
    data: [
      { userId: user.id, name: "Agressivo", mode: "AGRESSIVO", priceMultiplier: 0.97, targetMarginAdjustPct: -3 },
      { userId: user.id, name: "Equilibrado", mode: "EQUILIBRADO", priceMultiplier: 1, targetMarginAdjustPct: 0 },
      { userId: user.id, name: "Premium", mode: "PREMIUM", priceMultiplier: 1.06, targetMarginAdjustPct: 4 }
    ],
    skipDuplicates: true
  });

  console.log("Seed concluído. Login demo@precificaai.com / 123456");
}

main().finally(async () => prisma.$disconnect());

import { prisma } from "@/lib/db/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(6) });

export async function POST(req: Request) {
  try {
    const data = schema.parse(await req.json());
    const exists = await prisma.user.findUnique({ where: { email: data.email } });
    if (exists) return NextResponse.json({ error: "E-mail já cadastrado" }, { status: 400 });

    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        passwordHash,
        settings: { create: { targetMarginPct: 20, salesChannels: ["Shopee"], currency: "BRL" } },
        subscriptions: { create: { plan: "FREE" } }
      }
    });

    return NextResponse.json({ id: user.id });
  } catch {
    return NextResponse.json({ error: "Falha no cadastro" }, { status: 400 });
  }
}

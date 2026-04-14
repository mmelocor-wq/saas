import Link from "next/link";
import { Card } from "@/components/ui/card";
import { RegisterForm } from "@/components/forms/register-form";

export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <Card>
        <h1 className="mb-4 text-2xl font-bold">Criar conta gratuita</h1>
        <RegisterForm />
        <p className="mt-4 text-sm text-muted-foreground">Já tem conta? <Link href="/login" className="text-primary">Entrar</Link></p>
      </Card>
    </main>
  );
}

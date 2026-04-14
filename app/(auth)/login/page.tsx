import Link from "next/link";
import { Card } from "@/components/ui/card";
import { LoginForm } from "@/components/forms/login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <Card>
        <h1 className="mb-4 text-2xl font-bold">Entrar no PrecificaAI</h1>
        <LoginForm />
        <p className="mt-4 text-sm text-muted-foreground">Não tem conta? <Link href="/register" className="text-primary">Cadastre-se</Link></p>
      </Card>
    </main>
  );
}

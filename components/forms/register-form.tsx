"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const schema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(6) });
type FormValues = z.infer<typeof schema>;

export function RegisterForm() {
  const [error, setError] = useState("");
  const router = useRouter();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    const response = await fetch("/api/register", { method: "POST", body: JSON.stringify(data) });
    if (!response.ok) return setError("Erro ao criar conta.");
    router.push("/login");
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <Input placeholder="Nome" {...register("name")} />
      <Input placeholder="E-mail" {...register("email")} />
      <Input type="password" placeholder="Senha" {...register("password")} />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button disabled={isSubmitting}>{isSubmitting ? "Criando..." : "Criar conta"}</Button>
    </form>
  );
}

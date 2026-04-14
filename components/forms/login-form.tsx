"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const schema = z.object({ email: z.string().email(), password: z.string().min(6) });
type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const [error, setError] = useState("");
  const router = useRouter();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    const result = await signIn("credentials", { ...data, redirect: false });
    if (result?.error) return setError("Credenciais inválidas.");
    router.push("/dashboard");
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <Input placeholder="E-mail" {...register("email")} />
      <Input type="password" placeholder="Senha" {...register("password")} />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button disabled={isSubmitting}>{isSubmitting ? "Entrando..." : "Entrar"}</Button>
    </form>
  );
}

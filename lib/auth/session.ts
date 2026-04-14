import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";

export async function requireAuth() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Não autenticado");
  return session.user;
}

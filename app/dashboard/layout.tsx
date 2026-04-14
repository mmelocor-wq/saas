import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/auth-options";

const links = [
  ["/dashboard", "Dashboard"],
  ["/dashboard/calculator", "Calculadora"],
  ["/dashboard/products", "Produtos"],
  ["/dashboard/history", "Histórico"],
  ["/dashboard/reports", "Relatórios"],
  ["/dashboard/settings", "Configurações"]
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[220px_1fr]">
        <aside className="space-y-2 rounded-2xl border border-border bg-card p-4">
          <h2 className="mb-4 text-lg font-semibold">PrecificaAI</h2>
          {links.map(([href, label]) => (
            <Link key={href} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted" href={href}>{label}</Link>
          ))}
          <form action="/api/auth/signout" method="post" className="pt-4"><button className="text-sm text-muted-foreground" type="submit">Sair</button></form>
        </aside>
        <section>{children}</section>
      </div>
    </div>
  );
}

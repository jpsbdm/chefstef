import Link from "next/link";
import { getClients } from "@/server/queries/clients";
import { Button } from "@/components/ui/button";
import { DeleteClienteButton } from "@/components/clientes/DeleteClienteButton";
import { Plus, UserRound } from "lucide-react";

export default async function ClientesPage() {
  const clientes = await getClients();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Clientes</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {clientes.length} cliente{clientes.length !== 1 ? "s" : ""} cadastrado{clientes.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button asChild>
          <Link href="/clientes/novo">
            <Plus className="size-4" />
            Novo Cliente
          </Link>
        </Button>
      </div>

      {clientes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
          <UserRound className="size-10 mb-3 opacity-30" />
          <p className="font-medium">Nenhum cliente cadastrado</p>
          <p className="text-sm mt-1">Clique em &ldquo;Novo Cliente&rdquo; para começar.</p>
        </div>
      ) : (
        <div className="rounded-lg border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-4 py-2.5 font-medium">Nome</th>
                <th className="text-left px-4 py-2.5 font-medium hidden sm:table-cell">Telefone</th>
                <th className="text-left px-4 py-2.5 font-medium hidden md:table-cell">CEP</th>
                <th className="text-right px-4 py-2.5 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {clientes.map((c) => (
                <tr key={c.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                    {c.phone ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                    {c.postCode ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/clientes/${c.id}/editar`}
                        className="text-xs hover:underline"
                      >
                        Editar
                      </Link>
                      <DeleteClienteButton id={c.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

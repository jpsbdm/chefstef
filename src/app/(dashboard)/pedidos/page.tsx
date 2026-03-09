import Link from "next/link";
import { getOrders } from "@/server/queries/orders";
import { Button } from "@/components/ui/button";
import { DeletePedidoButton } from "@/components/pedidos/DeletePedidoButton";
import { Plus, FileText } from "lucide-react";

const statusLabel: Record<string, string> = {
  pendente: "Pendente",
  preparando: "Preparando",
  entregue: "Entregue",
};

const statusColor: Record<string, string> = {
  pendente: "bg-yellow-100 text-yellow-800",
  preparando: "bg-blue-100 text-blue-800",
  entregue: "bg-green-100 text-green-800",
};

function formatWeekRange(start?: Date | null, end?: Date | null) {
  if (!start || !end) return "—";
  const fmt = (d: Date) =>
    new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
  return `${fmt(start)} – ${fmt(end)}`;
}

export default async function PedidosPage() {
  const pedidos = await getOrders();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Pedidos</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {pedidos.length} pedido{pedidos.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button asChild>
          <Link href="/pedidos/novo">
            <Plus className="size-4" />
            Novo Pedido
          </Link>
        </Button>
      </div>

      {pedidos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
          <FileText className="size-10 mb-3 opacity-30" />
          <p className="font-medium">Nenhum pedido registrado</p>
          <p className="text-sm mt-1">Clique em &ldquo;Novo Pedido&rdquo; para começar.</p>
        </div>
      ) : (
        <div className="rounded-lg border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-4 py-2.5 font-medium">Cliente</th>
                <th className="text-left px-4 py-2.5 font-medium hidden sm:table-cell">Semana</th>
                <th className="text-left px-4 py-2.5 font-medium">Status</th>
                <th className="text-left px-4 py-2.5 font-medium hidden md:table-cell">Pago</th>
                <th className="text-right px-4 py-2.5 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {pedidos.map((p) => (
                <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">{p.clientName}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                    {formatWeekRange(p.weekStartDate, p.weekEndDate)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        statusColor[p.status] ?? "bg-muted text-muted-foreground"
                      }`}
                    >
                      {statusLabel[p.status] ?? p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span
                      className={`text-xs font-medium ${
                        p.paid ? "text-green-700" : "text-muted-foreground"
                      }`}
                    >
                      {p.paid ? "Sim" : "Não"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/pedidos/${p.id}/editar`}
                        className="text-xs hover:underline"
                      >
                        Editar
                      </Link>
                      <DeletePedidoButton id={p.id} />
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

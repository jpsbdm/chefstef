import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { PedidoForm } from "@/components/pedidos/PedidoForm";
import { getOrderById } from "@/server/queries/orders";
import { getMenuOptions } from "@/server/queries/menu";
import { getClients } from "@/server/queries/clients";
import { getOrCreateCurrentWeek } from "@/server/queries/weeks";
import { updateOrder } from "@/server/actions/orders";

type Props = { params: Promise<{ id: string }> };

export default async function EditarPedidoPage({ params }: Props) {
  const { id } = await params;
  const [order, menuOptions, clients, currentWeek] = await Promise.all([
    getOrderById(Number(id)),
    getMenuOptions(),
    getClients(),
    getOrCreateCurrentWeek(),
  ]);

  if (!order || !currentWeek) notFound();

  const action = updateOrder.bind(null, order.id);

  return (
    <div className="space-y-4">
      <div>
        <Link
          href="/pedidos"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-2"
        >
          <ChevronLeft className="size-3.5" />
          Pedidos
        </Link>
        <h1 className="text-xl font-semibold">Editar Pedido</h1>
        <p className="text-muted-foreground text-sm">{order.clientName}</p>
      </div>
      <PedidoForm
        action={action}
        menuOptions={menuOptions}
        clients={clients}
        currentWeek={currentWeek}
        defaultValues={{
          clientId: order.clientId,
          clientName: order.clientName,
          paid: order.paid,
          observations: order.observations ?? undefined,
          deliveryFee: order.deliveryFee ?? "0",
          deliveryAddress: order.deliveryAddress ?? undefined,
          status: order.status,
          items: order.items
            .filter((item) => item.menuOptionId !== null)
            .map((item) => ({
              menuOptionId: item.menuOptionId!,
              quantity: item.quantity,
            })),
        }}
        submitLabel="Salvar Alterações"
        showAdvanced
      />
    </div>
  );
}

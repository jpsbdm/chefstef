"use client";

import { useActionState, useState } from "react";
import type { OrderResult } from "@/server/actions/orders";

type MenuOption = { id: number; name: string; price: string };
type ClientOption = { id: number; name: string };
type Week = { id: number; startDate: Date; endDate: Date };

type DefaultValues = {
  clientId?: number | null;
  clientName?: string;
  paid?: boolean;
  observations?: string;
  deliveryFee?: string;
  deliveryAddress?: string;
  status?: "pendente" | "preparando" | "entregue";
  items?: { menuOptionId: number; quantity: number }[];
};

type Props = {
  action: (prev: unknown, formData: FormData) => Promise<OrderResult>;
  menuOptions: MenuOption[];
  clients: ClientOption[];
  currentWeek: Week;
  defaultValues?: DefaultValues;
  submitLabel?: string;
  /** Exibe campos de status e pago (usar na edição) */
  showAdvanced?: boolean;
};

function getISOWeek(date: Date): number {
  const d = new Date(
    Date.UTC(
      new Date(date).getUTCFullYear(),
      new Date(date).getUTCMonth(),
      new Date(date).getUTCDate()
    )
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

const inputCls =
  "flex h-10 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const selectCls =
  "flex h-10 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function PedidoForm({
  action,
  menuOptions,
  clients,
  currentWeek,
  defaultValues = {},
  submitLabel = "Registrar Pedido",
  showAdvanced = false,
}: Props) {
  const [state, formAction] = useActionState<OrderResult | null, FormData>(
    async (_prev, formData) => action(_prev, formData),
    null
  );

  // Quantities map: menuOptionId → quantity (starts at 0 for all items)
  const initialQty: Record<number, number> = {};
  menuOptions.forEach((opt) => {
    const existing = defaultValues.items?.find((i) => i.menuOptionId === opt.id);
    initialQty[opt.id] = existing?.quantity ?? 0;
  });
  const [quantities, setQuantities] = useState<Record<number, number>>(initialQty);

  const [clientSearch, setClientSearch] = useState(defaultValues.clientName ?? "");
  const [selectedClientId, setSelectedClientId] = useState<number | null>(
    defaultValues.clientId ?? null
  );
  const [showDropdown, setShowDropdown] = useState(false);

  const [deliveryType, setDeliveryType] = useState<"retirada" | "entrega">(
    defaultValues.deliveryAddress ? "entrega" : "retirada"
  );
  const [deliveryAddress, setDeliveryAddress] = useState(defaultValues.deliveryAddress ?? "");
  const [deliveryFee, setDeliveryFee] = useState(defaultValues.deliveryFee ?? "0");

  const filteredClients =
    clientSearch.length >= 1
      ? clients
          .filter((c) => c.name.toLowerCase().includes(clientSearch.toLowerCase()))
          .slice(0, 6)
      : [];

  function increment(id: number) {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  function decrement(id: number) {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) - 1) }));
  }

  // Only items with quantity > 0 go in the order
  const items = menuOptions
    .filter((opt) => (quantities[opt.id] ?? 0) > 0)
    .map((opt) => ({ menuOptionId: opt.id, quantity: quantities[opt.id] }));

  const weekNumber = getISOWeek(currentWeek.startDate);

  return (
    <form action={formAction} className="space-y-3 pb-24">
      {/* Hidden fields */}
      <input type="hidden" name="weekId" value={currentWeek.id} />
      <input type="hidden" name="clientId" value={selectedClientId ?? ""} />
      <input type="hidden" name="items" value={JSON.stringify(items)} />
      {!showAdvanced && <input type="hidden" name="status" value="pendente" />}
      <input
        type="hidden"
        name="deliveryFee"
        value={deliveryType === "retirada" ? "0" : deliveryFee}
      />
      <input
        type="hidden"
        name="deliveryAddress"
        value={deliveryType === "entrega" ? deliveryAddress : ""}
      />

      <p className="text-sm text-muted-foreground">Semana {weekNumber}</p>

      {/* Cliente */}
      <div className="rounded-xl border p-4 space-y-2">
        <p className="text-sm font-semibold text-primary">Cliente</p>
        <div className="relative">
          <input
            name="clientName"
            value={clientSearch}
            onChange={(e) => {
              setClientSearch(e.target.value);
              setSelectedClientId(null);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
            placeholder="Digite para buscar cliente..."
            className={inputCls}
            autoComplete="off"
          />
          {showDropdown && filteredClients.length > 0 && (
            <div className="absolute z-10 w-full mt-1 bg-background border rounded-lg shadow-lg max-h-48 overflow-y-auto">
              {filteredClients.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="w-full text-left px-3 py-2.5 text-sm hover:bg-muted"
                  onMouseDown={() => {
                    setClientSearch(c.name);
                    setSelectedClientId(c.id);
                    setShowDropdown(false);
                  }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tipo de entrega */}
      <div className="rounded-xl border p-4 space-y-3">
        <p className="text-sm font-semibold text-primary">Tipo de Entrega</p>
        <div className="grid grid-cols-2 gap-2">
          {(["retirada", "entrega"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setDeliveryType(type)}
              className={`rounded-lg border py-2.5 text-sm font-medium transition-colors ${
                deliveryType === type
                  ? "border-green-500 bg-green-50 text-green-700"
                  : "border-input text-muted-foreground hover:bg-muted"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
        {deliveryType === "entrega" && (
          <div className="space-y-2">
            <input
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Endereço de entrega..."
              className={inputCls}
            />
            <div className="flex items-center gap-2">
              <label className="text-xs text-muted-foreground whitespace-nowrap">
                Taxa de entrega R$
              </label>
              <input
                type="number"
                min={0}
                step="0.50"
                value={deliveryFee}
                onChange={(e) => setDeliveryFee(e.target.value)}
                className="flex h-8 w-24 rounded-lg border border-input bg-transparent px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>
        )}
      </div>

      {/* Itens */}
      <div className="rounded-xl border p-4 space-y-4">
        <p className="text-sm font-semibold">Itens do Pedido</p>
        {menuOptions.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nenhum item no cardápio. Execute{" "}
            <code className="text-xs bg-muted px-1 py-0.5 rounded">npm run db:seed</code>
          </p>
        ) : (
          menuOptions.map((opt) => (
            <div key={opt.id} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{opt.name}</p>
                <p className="text-xs text-muted-foreground">R$ {Number(opt.price).toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => decrement(opt.id)}
                  className="w-9 h-9 rounded-lg bg-red-100 text-red-600 font-bold text-xl flex items-center justify-center hover:bg-red-200 transition-colors select-none"
                >
                  −
                </button>
                <span className="w-5 text-center font-medium text-sm tabular-nums">
                  {quantities[opt.id] ?? 0}
                </span>
                <button
                  type="button"
                  onClick={() => increment(opt.id)}
                  className="w-9 h-9 rounded-lg bg-green-500 text-white font-bold text-xl flex items-center justify-center hover:bg-green-600 transition-colors select-none"
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Observações */}
      <div className="rounded-xl border p-4 space-y-2">
        <p className="text-sm font-semibold text-primary">Observações</p>
        <textarea
          name="observations"
          defaultValue={defaultValues.observations}
          placeholder="Ex: sem cebola, marmita grande..."
          rows={3}
          className="flex w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
        />
        <p className="text-xs text-muted-foreground">
          Opcional - adicione observações especiais do cliente
        </p>
      </div>

      {/* Campos avançados — só na edição */}
      {showAdvanced && (
        <div className="rounded-xl border p-4 space-y-3">
          <p className="text-sm font-semibold">Opções avançadas</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground font-medium">Status</label>
              <select
                name="status"
                defaultValue={defaultValues.status ?? "pendente"}
                className={selectCls}
              >
                <option value="pendente">Pendente</option>
                <option value="preparando">Preparando</option>
                <option value="entregue">Entregue</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground font-medium">Pagamento</label>
              <label className="flex items-center gap-2 h-10 cursor-pointer">
                <input
                  type="checkbox"
                  name="paid"
                  defaultChecked={defaultValues.paid ?? false}
                  className="size-4 rounded"
                />
                <span className="text-sm">Pago</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {state && !state.ok && (
        <p className="text-sm text-destructive px-1">{state.error}</p>
      )}

      {/* Botão fixo no rodapé */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur border-t">
        <button
          type="submit"
          className="w-full h-12 rounded-xl bg-green-500 text-white font-semibold text-base hover:bg-green-600 active:bg-green-700 transition-colors"
        >
          ✓ {submitLabel}
        </button>
      </div>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { deleteClient } from "@/server/actions/clients";

export function DeleteClienteButton({ id }: { id: number }) {
  const [state, action] = useActionState(
    async (_prev: unknown, _formData: FormData) => deleteClient(id),
    null
  );

  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Deseja excluir este cliente?")) e.preventDefault();
      }}
      className="inline"
    >
      {state && !state.ok && (
        <span className="text-xs text-destructive block mb-1">{state.error}</span>
      )}
      <button
        type="submit"
        className="text-xs text-destructive hover:underline"
      >
        Excluir
      </button>
    </form>
  );
}

"use client";

import { criarItem } from "@/actions/item-actions";

export default function ItemForm() {
  return (
    <form action={criarItem} className="space-y-4 border rounded-lg p-6">

      <input
        name="nome"
        type="text"
        placeholder="Nome do item"
        required
        className="w-full border rounded-md p-2"
      />

      <input
        name="quantidade"
        type="number"
        min="1"
        placeholder="Quantidade"
        required
        className="w-full border rounded-md p-2"
      />

      <select
        name="prioridade"
        required
        className="w-full border rounded-md p-2"
      >
        <option value="">Selecione a prioridade</option>
        <option value="ALTA">Alta</option>
        <option value="MEDIA">Média</option>
        <option value="BAIXA">Baixa</option>
      </select>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Salvar Item
      </button>

    </form>
  );
}
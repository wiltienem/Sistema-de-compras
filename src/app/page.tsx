import ItemForm from "@/components/item-form";
import ItemCard from "@/components/item-card";
import { listarItens } from "@/actions/item-actions";

export default async function Home() {
  const itens = await listarItens();

  return (
    <main className="max-w-4xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-8">
        Lista de Compras
      </h1>

      <ItemForm />

      <div className="mt-8 space-y-4">
        {itens.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
          />
        ))}
      </div>

    </main>
  );
}
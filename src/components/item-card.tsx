import {
  excluirItem,
  marcarComprado,
} from "@/actions/item-actions";

type Props = {
  item: {
    id: string;
    nome: string;
    quantidade: number;
    prioridade: string;
    comprado: boolean;
  };
};

export default function ItemCard({ item }: Props) {
  return (
    <div className="border rounded-lg p-4">

      <h2 className="font-bold">{item.nome}</h2>

      <p>Quantidade: {item.quantidade}</p>

      <p>Prioridade: {item.prioridade}</p>

      <p>
        Status:
        {item.comprado ? " Comprado" : " Pendente"}
      </p>

      <div className="flex gap-2 mt-4">

        {!item.comprado && (
          <form
            action={async () => {
              "use server";
              await marcarComprado(item.id);
            }}
          >
            <button>
              Comprado
            </button>
          </form>
        )}

        <form
          action={async () => {
            "use server";
            await excluirItem(item.id);
          }}
        >
          <button>
            Excluir
          </button>
        </form>

      </div>

    </div>
  );
}
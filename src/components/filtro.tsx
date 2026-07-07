"use client";

type Props = {
  status: string;
  prioridade: string;
  onStatusChange: (v: string) => void;
  onPrioridadeChange: (v: string) => void;
};

export default function Filtro({
  status,
  prioridade,
  onStatusChange,
  onPrioridadeChange,
}: Props) {
  return (
    <div className="flex gap-4 mb-6">
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="">Todos</option>
        <option value="pendente">Pendentes</option>
        <option value="comprado">Comprados</option>
      </select>

      <select
        value={prioridade}
        onChange={(e) => onPrioridadeChange(e.target.value)}
      >
        <option value="">Todas</option>
        <option value="ALTA">Alta</option>
        <option value="MEDIA">Média</option>
        <option value="BAIXA">Baixa</option>
      </select>
    </div>
  );
}
import { prisma } from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/auth";

export default async function Dashboard() {
  const userId = await getCurrentUserId();

  const total = await prisma.item.count({
    where: { userId },
  });

  const comprados = await prisma.item.count({
    where: {
      userId,
      comprado: true,
    },
  });

  const pendentes = await prisma.item.count({
    where: {
      userId,
      comprado: false,
    },
  });

  const percentual =
    total === 0 ? 0 : Math.round((comprados / total) * 100);

  return (
    <div className="grid grid-cols-4 gap-4 p-8">
      <div className="border rounded-lg p-6">
        <h2>Total</h2>
        <p>{total}</p>
      </div>

      <div className="border rounded-lg p-6">
        <h2>Comprados</h2>
        <p>{comprados}</p>
      </div>

      <div className="border rounded-lg p-6">
        <h2>Pendentes</h2>
        <p>{pendentes}</p>
      </div>

      <div className="border rounded-lg p-6">
        <h2>Concluído</h2>
        <p>{percentual}%</p>
      </div>
    </div>
  );
}
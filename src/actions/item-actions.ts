"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/auth";



export async function criarItem(formData: FormData) {
  const nome = formData.get("nome") as string;
  const quantidade = Number(formData.get("quantidade"));
  const prioridade = formData.get("prioridade") as
    | "ALTA"
    | "MEDIA"
    | "BAIXA";

  const userId = await getCurrentUserId();

  // Regra de negócio
  if (prioridade === "ALTA") {
    const quantidadeAlta = await prisma.item.count({
      where: {
        userId,
        prioridade: "ALTA",
        comprado: false,
      },
    });

    if (quantidadeAlta >= 5) {
      throw new Error(
        "Você já possui 5 itens de prioridade alta pendentes. Conclua ou exclua um deles antes de cadastrar outro."
      );
    }
  }

  await prisma.item.create({
    data: {
      nome,
      quantidade,
      prioridade,
      userId,
    },
  });
}

export async function listarItens() {
  const userId = await getCurrentUserId();

  return await prisma.item.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function editarItem(
  id: string,
  formData: FormData
) {
  const userId = await getCurrentUserId();

  const nome = formData.get("nome") as string;
  const quantidade = Number(formData.get("quantidade"));
  const prioridade = formData.get("prioridade") as
    | "ALTA"
    | "MEDIA"
    | "BAIXA";

  await prisma.item.update({
    where: {
      id,
    },
    data: {
      nome,
      quantidade,
      prioridade,
    },
  });
}
export async function excluirItem(id: string) {
  const userId = await getCurrentUserId();

  // Verifica se o item pertence ao usuário
  const item = await prisma.item.findFirst({
    where: {
      id,
      userId,
    },
  });

  if (!item) {
    throw new Error("Item não encontrado.");
  }

  await prisma.item.delete({
    where: {
      id,
    },
  });
}
export async function marcarComprado(id: string) {
  const userId = await getCurrentUserId();

  // Verifica se o item pertence ao usuário
  const item = await prisma.item.findFirst({
    where: {
      id,
      userId,
    },
  });

  if (!item) {
    throw new Error("Item não encontrado.");
  }

  await prisma.item.update({
    where: {
      id,
    },
    data: {
      comprado: true,
    },
  });
}
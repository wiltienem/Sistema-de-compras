import { auth } from "@clerk/nextjs/server";

export async function getCurrentUserId() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Usuário não autenticado.");
  }

  return userId;
}
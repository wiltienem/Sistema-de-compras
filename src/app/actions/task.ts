"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function addTask(title:string) {
     const { userId } = await auth()

     if (!userId) {
        return redirect("/login")
     }

     await prisma.task.create({
        data: {
            title,
            userId,
        }
     })
    
     revalidatePath("/dashboard")
}
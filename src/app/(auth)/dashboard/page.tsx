import { ButtonAddTask } from "@/components/button-add-task"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { auth } from "@clerk/nextjs/server"
import { CheckIcon, TrashIcon } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

export default async function Dashboard() {

  const { userId } = await auth()

  if (!userId) {
    return redirect("/login")
  }

  const tasks = await prisma.task.findMany({
    where: {
      userId,
    }
  })
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Minhas Tasks</h1>
        <ButtonAddTask />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Titulo</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id}>
              <TableCell>{task.title}</TableCell>
              <TableCell className="text-rigth">
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" size="icon">
                    <CheckIcon />
                  </Button>
                  <Button variant="destructive" size="icon">
                    <TrashIcon />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

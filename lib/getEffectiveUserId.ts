import { prisma } from "@/lib/prisma"
import { stackServerApp } from "@/stack/server"
import { redirect } from "next/navigation"

export async function getEffectiveUserId() {
  const user = await stackServerApp.getUser()

  if (!user) {
    redirect("/sign-in")
  }

  const userId = user.id
  const email = (user as any)?.email ?? null

  // check if user exists
  let authorized = await prisma.authorizedUser.findUnique({
    where: { userId }
  })

  // auto-create if missing
  if (!authorized) {
    authorized = await prisma.authorizedUser.create({
      data: {
        userId,
        email: email || "unknown@example.com"
      }
    })
  }

  return userId
}
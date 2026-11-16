"use server"
import { prisma } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";

export async function onBoard() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    throw new Error("Unauthorized");
  }

  const email = clerkUser.emailAddresses[0]?.emailAddress ?? null;

  try {
    return await prisma.user.upsert({
      where: {
        clerkId: clerkUser.id,
      },

      create: {
        clerkId: clerkUser.id,
        email,
        firstname: clerkUser.firstName,
        lastname: clerkUser.lastName,
        imageUrl: clerkUser.imageUrl,
      },

      update: {
        email,
        firstname: clerkUser.firstName,
        lastname: clerkUser.lastName,
        imageUrl: clerkUser.imageUrl,
      },
    });
  } catch (error) {
    console.error("ONBOARD ERROR:", error);
    throw error;
  }
}
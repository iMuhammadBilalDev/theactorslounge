'use server'

import { prisma } from "@/lib/db"

export const getUserFromSupabase = async (email: string) => {
  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    try {
      const userFromSupabase = await prisma.user.findUnique({
        where: {
          email: email,
        },
      });

      return userFromSupabase; // Return if successful
    } catch (error: any) {
      attempts++;
      console.error(`Error fetching user (Attempt ${attempts}/${maxAttempts}):`, error);

      if (attempts >= maxAttempts) {
        throw new Error("Failed to fetch user after multiple attempts.");
      }
    }
  }
};

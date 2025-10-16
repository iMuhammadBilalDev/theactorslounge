/*
  Warnings:

  - You are about to drop the column `status` on the `CheckoutSession` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `CheckoutSession` table. All the data in the column will be lost.
  - Added the required column `completed` to the `CheckoutSession` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stripeSessionId` to the `CheckoutSession` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CheckoutSession" DROP COLUMN "status",
DROP COLUMN "userId",
ADD COLUMN     "completed" BOOLEAN NOT NULL,
ADD COLUMN     "stripeSessionId" TEXT NOT NULL;

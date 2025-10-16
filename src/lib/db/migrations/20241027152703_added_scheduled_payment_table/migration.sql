/*
  Warnings:

  - You are about to drop the column `balanceDueAmount` on the `CheckoutSession` table. All the data in the column will be lost.
  - You are about to drop the column `balanceDueDate` on the `CheckoutSession` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "CheckoutSession" DROP COLUMN "balanceDueAmount",
DROP COLUMN "balanceDueDate";

-- CreateTable
CREATE TABLE "ScheduledPayment" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "amount" INTEGER NOT NULL,
    "stripeCustomerId" TEXT NOT NULL,
    "reminderEmailDate" TIMESTAMP(3) NOT NULL,
    "customerName" TEXT NOT NULL,

    CONSTRAINT "ScheduledPayment_pkey" PRIMARY KEY ("id")
);

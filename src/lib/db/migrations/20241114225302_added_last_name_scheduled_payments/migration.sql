/*
  Warnings:

  - You are about to drop the column `customerName` on the `ScheduledPayment` table. All the data in the column will be lost.
  - Added the required column `customerFirstName` to the `ScheduledPayment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customerLastName` to the `ScheduledPayment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ScheduledPayment" DROP COLUMN "customerName",
ADD COLUMN     "customerFirstName" TEXT NOT NULL,
ADD COLUMN     "customerLastName" TEXT NOT NULL;

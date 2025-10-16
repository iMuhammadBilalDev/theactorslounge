/*
  Warnings:

  - You are about to drop the column `userEmail` on the `CheckoutSession` table. All the data in the column will be lost.
  - You are about to drop the column `userEmail` on the `FormSubmission` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "CheckoutSession" DROP COLUMN "userEmail";

-- AlterTable
ALTER TABLE "FormSubmission" DROP COLUMN "userEmail";

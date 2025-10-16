/*
  Warnings:

  - You are about to drop the column `email` on the `CheckoutSession` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `FormSubmission` table. All the data in the column will be lost.
  - Added the required column `userEmail` to the `CheckoutSession` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userEmail` to the `FormSubmission` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CheckoutSession" DROP COLUMN "email",
ADD COLUMN     "userEmail" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "FormSubmission" DROP COLUMN "email",
ADD COLUMN     "userEmail" TEXT NOT NULL;

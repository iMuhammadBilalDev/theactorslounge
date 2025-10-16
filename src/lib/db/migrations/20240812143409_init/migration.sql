/*
  Warnings:

  - Added the required column `email` to the `CheckoutSession` table without a default value. This is not possible if the table is not empty.
  - Added the required column `formData` to the `CheckoutSession` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `FormSubmission` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CheckoutSession" ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "formData" JSONB NOT NULL;

-- AlterTable
ALTER TABLE "FormSubmission" ADD COLUMN     "email" TEXT NOT NULL;

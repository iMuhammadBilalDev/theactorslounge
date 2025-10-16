/*
  Warnings:

  - Added the required column `reminderEmailAddress` to the `ScheduledPayment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ScheduledPayment" ADD COLUMN     "reminderEmailAddress" TEXT NOT NULL;

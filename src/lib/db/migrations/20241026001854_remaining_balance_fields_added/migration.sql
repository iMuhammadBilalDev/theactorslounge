-- AlterTable
ALTER TABLE "CheckoutSession" ADD COLUMN     "balanceDueAmount" TEXT,
ADD COLUMN     "balanceDueDate" TIMESTAMP(3);

/*
  Warnings:

  - A unique constraint covering the columns `[appointmentId]` on the table `Appointment` will be added. If there are existing duplicate values, this will fail.
  - The required column `appointmentId` was added to the `Appointment` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `appointmentTime` to the `Appointment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Appointment" ADD COLUMN     "appointmentId" TEXT NOT NULL,
ADD COLUMN     "appointmentTime" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Appointment_appointmentId_key" ON "Appointment"("appointmentId");

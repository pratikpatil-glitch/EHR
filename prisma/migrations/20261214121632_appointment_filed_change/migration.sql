/*
  Warnings:

  - You are about to drop the column `poviderId` on the `Appointment` table. All the data in the column will be lost.
  - Added the required column `providerId` to the `Appointment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Appointment" DROP CONSTRAINT "Appointment_poviderId_fkey";

-- AlterTable
ALTER TABLE "Appointment" DROP COLUMN "poviderId",
ADD COLUMN     "providerId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

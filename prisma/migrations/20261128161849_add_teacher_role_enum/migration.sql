/*
  Warnings:

  - You are about to drop the column `coordinator` on the `Teacher` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "TeacherRole" AS ENUM ('COORDINATOR', 'CAREER_COMMISSION_MEMBER', 'EVALUATION_COMMISSION_MEMBER', 'PAO_TUTOR');

-- AlterTable
ALTER TABLE "Teacher" DROP COLUMN "coordinator",
ADD COLUMN     "role" "TeacherRole" NOT NULL DEFAULT 'COORDINATOR';

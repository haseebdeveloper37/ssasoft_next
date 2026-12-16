/*
  Warnings:

  - You are about to drop the column `departmentId` on the `jobs` table. All the data in the column will be lost.
  - You are about to drop the `departments` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `jobs` DROP FOREIGN KEY `jobs_departmentId_fkey`;

-- DropIndex
DROP INDEX `jobs_departmentId_fkey` ON `jobs`;

-- AlterTable
ALTER TABLE `jobs` DROP COLUMN `departmentId`;

-- DropTable
DROP TABLE `departments`;

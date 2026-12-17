/*
  Warnings:

  - You are about to drop the column `challenge` on the `case_studies` table. All the data in the column will be lost.
  - You are about to drop the column `challengeHtml` on the `case_studies` table. All the data in the column will be lost.
  - You are about to drop the column `results` on the `case_studies` table. All the data in the column will be lost.
  - You are about to drop the column `resultsHtml` on the `case_studies` table. All the data in the column will be lost.
  - You are about to drop the column `solution` on the `case_studies` table. All the data in the column will be lost.
  - You are about to drop the column `solutionHtml` on the `case_studies` table. All the data in the column will be lost.
  - You are about to drop the `case_study_images` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `case_study_metrics` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `content` to the `case_studies` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `case_study_images` DROP FOREIGN KEY `case_study_images_caseStudyId_fkey`;

-- DropForeignKey
ALTER TABLE `case_study_images` DROP FOREIGN KEY `case_study_images_mediaId_fkey`;

-- DropForeignKey
ALTER TABLE `case_study_metrics` DROP FOREIGN KEY `case_study_metrics_caseStudyId_fkey`;

-- AlterTable
ALTER TABLE `case_studies` DROP COLUMN `challenge`,
    DROP COLUMN `challengeHtml`,
    DROP COLUMN `results`,
    DROP COLUMN `resultsHtml`,
    DROP COLUMN `solution`,
    DROP COLUMN `solutionHtml`,
    ADD COLUMN `content` JSON NOT NULL,
    ADD COLUMN `statusBeforeTrash` ENUM('DRAFT', 'SCHEDULED', 'PUBLISHED', 'ARCHIVED') NULL,
    ADD COLUMN `trashedAt` DATETIME(3) NULL;

-- DropTable
DROP TABLE `case_study_images`;

-- DropTable
DROP TABLE `case_study_metrics`;

-- CreateIndex
CREATE INDEX `case_studies_trashedAt_idx` ON `case_studies`(`trashedAt`);

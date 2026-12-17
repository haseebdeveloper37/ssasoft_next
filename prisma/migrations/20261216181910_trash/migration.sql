-- AlterTable
ALTER TABLE `jobs` ADD COLUMN `statusBeforeTrash` ENUM('DRAFT', 'OPEN', 'CLOSED') NULL,
    ADD COLUMN `trashedAt` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `posts` ADD COLUMN `statusBeforeTrash` ENUM('DRAFT', 'SCHEDULED', 'PUBLISHED', 'ARCHIVED') NULL,
    ADD COLUMN `trashedAt` DATETIME(3) NULL;

-- CreateIndex
CREATE INDEX `jobs_trashedAt_idx` ON `jobs`(`trashedAt`);

-- CreateIndex
CREATE INDEX `posts_trashedAt_idx` ON `posts`(`trashedAt`);

-- AlterTable
ALTER TABLE `authors` ADD COLUMN `jobTitle` VARCHAR(150) NULL;

-- AlterTable
ALTER TABLE `posts` ADD COLUMN `reviewerId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `posts` ADD CONSTRAINT `posts_reviewerId_fkey` FOREIGN KEY (`reviewerId`) REFERENCES `authors`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

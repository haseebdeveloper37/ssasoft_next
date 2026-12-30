-- AlterTable
ALTER TABLE `authors` ADD COLUMN `about` TEXT NULL,
    ADD COLUMN `education` VARCHAR(300) NULL,
    ADD COLUMN `expertise` TEXT NULL,
    ADD COLUMN `highlights` TEXT NULL,
    ADD COLUMN `linkedinUrl` VARCHAR(300) NULL,
    ADD COLUMN `qualifications` TEXT NULL;

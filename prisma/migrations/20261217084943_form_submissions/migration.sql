-- CreateTable
CREATE TABLE `form_submissions` (
    `id` VARCHAR(191) NOT NULL,
    `form` ENUM('CONTACT', 'NEWSLETTER') NOT NULL,
    `source` VARCHAR(50) NOT NULL,
    `name` VARCHAR(100) NULL,
    `email` VARCHAR(254) NOT NULL,
    `phone` VARCHAR(50) NULL,
    `company` VARCHAR(200) NULL,
    `service` VARCHAR(100) NULL,
    `message` TEXT NULL,
    `status` ENUM('NEW', 'CONTACTED', 'CLOSED', 'SPAM') NOT NULL DEFAULT 'NEW',
    `notes` TEXT NULL,
    `emailSent` BOOLEAN NOT NULL DEFAULT false,
    `pageUrl` VARCHAR(1024) NULL,
    `ip` VARCHAR(45) NULL,
    `userAgent` VARCHAR(512) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `form_submissions_form_status_createdAt_idx`(`form`, `status`, `createdAt`),
    INDEX `form_submissions_status_createdAt_idx`(`status`, `createdAt`),
    INDEX `form_submissions_email_idx`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

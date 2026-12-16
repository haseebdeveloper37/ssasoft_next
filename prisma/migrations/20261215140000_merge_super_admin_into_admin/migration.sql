-- Merge the SUPER_ADMIN role into ADMIN ("Administrator").
-- Existing Super Admins become Administrators first, so no row holds a value that is about to be removed.
UPDATE `users` SET `role` = 'ADMIN' WHERE `role` = 'SUPER_ADMIN';

-- AlterTable
ALTER TABLE `users` MODIFY `role` ENUM('ADMIN', 'EDITOR', 'AUTHOR', 'HR') NOT NULL DEFAULT 'AUTHOR';

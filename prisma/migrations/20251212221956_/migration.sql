-- DropForeignKey
ALTER TABLE `filme` DROP FOREIGN KEY `Filme_id_users_fkey`;

-- AddForeignKey
ALTER TABLE `Filme` ADD CONSTRAINT `Filme_id_users_fkey` FOREIGN KEY (`id_users`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NOT NULL,
    `idade` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Filme` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titulo` VARCHAR(191) NOT NULL,
    `sinopse` VARCHAR(191) NOT NULL,
    `status` VARCHAR(15) NOT NULL,
    `id_users` INTEGER NOT NULL,

    INDEX `Filmes_id_users_fkey`(`id_users`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Filme` ADD CONSTRAINT `Filme_id_users_fkey` FOREIGN KEY (`id_users`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

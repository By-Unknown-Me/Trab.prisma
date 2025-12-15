/*
  Warnings:

  - You are about to alter the column `idade` on the `User` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.
  - Added the required column `data_de_lancamento` to the `Filme` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Filme` ADD COLUMN `data_de_lancamento` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `User` MODIFY `idade` INTEGER NOT NULL;

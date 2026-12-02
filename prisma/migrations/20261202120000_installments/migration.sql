-- AlterTable
ALTER TABLE `Payment` ADD COLUMN `part` INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN `parts` INTEGER NOT NULL DEFAULT 1;

-- AlterTable
ALTER TABLE `Enrollment` ADD COLUMN `balanceDueAt` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `Payment` MODIFY `status` ENUM('pending', 'paid', 'failed', 'partial') NOT NULL DEFAULT 'pending';

-- AlterTable
ALTER TABLE `Enrollment` MODIFY `status` ENUM('pending', 'paid', 'failed', 'partial') NOT NULL DEFAULT 'pending';

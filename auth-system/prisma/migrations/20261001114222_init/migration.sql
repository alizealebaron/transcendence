-- CreateTable
CREATE TABLE `user_showdown` (
    `user_id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_name` VARCHAR(191) NULL,
    `user_email` VARCHAR(191) NOT NULL,
    `user_password` VARCHAR(191) NOT NULL,
    `user_role` VARCHAR(191) NOT NULL,
    `user_win` INTEGER NOT NULL,
    `user_loose` INTEGER NOT NULL,
    `user_elo` INTEGER NOT NULL,
    `user_language` VARCHAR(191) NOT NULL,
    `user_avatar` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `user_showdown_user_name_key`(`user_name`),
    UNIQUE INDEX `user_showdown_user_email_key`(`user_email`),
    PRIMARY KEY (`user_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

/*
  Warnings:

  - You are about to drop the column `ownerId` on the `AuthorizedUser` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `AuthorizedUser` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `userId` to the `AuthorizedUser` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "AuthorizedUser_ownerId_email_key";

-- AlterTable
ALTER TABLE "AuthorizedUser" DROP COLUMN "ownerId",
ADD COLUMN     "role" TEXT NOT NULL DEFAULT 'user',
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "email" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "AuthorizedUser_userId_key" ON "AuthorizedUser"("userId");

-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN "variantSelection" TEXT;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "asin" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "price" REAL NOT NULL,
    "images" TEXT,
    "category" TEXT,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "parentAsin" TEXT,
    "variantSku" TEXT,
    "variantData" TEXT,
    "isParent" BOOLEAN NOT NULL DEFAULT false,
    "childrenJson" TEXT
);
INSERT INTO "new_Product" ("asin", "category", "createdAt", "description", "id", "images", "isActive", "price", "stock", "title", "updatedAt") SELECT "asin", "category", "createdAt", "description", "id", "images", "isActive", "price", "stock", "title", "updatedAt" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
CREATE UNIQUE INDEX "Product_asin_key" ON "Product"("asin");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

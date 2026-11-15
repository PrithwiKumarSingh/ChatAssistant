-- CreateTable
CREATE TABLE "test" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "desc" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "test_id_key" ON "test"("id");

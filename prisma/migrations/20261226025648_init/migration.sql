-- CreateTable
CREATE TABLE "Project" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "roleColor" TEXT NOT NULL,
    "projectType" TEXT,
    "projectTypeColor" TEXT,
    "status" TEXT,
    "statusColor" TEXT,
    "taglineEn" TEXT NOT NULL,
    "taglineId" TEXT,
    "descEn" TEXT NOT NULL,
    "descId" TEXT,
    "tech" TEXT[],
    "img" TEXT NOT NULL,
    "github" TEXT,
    "link" TEXT,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");

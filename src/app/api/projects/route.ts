import { prisma } from "../../../lib/prisma";

export const dynamic = "force-dynamic"; // selalu ambil data terbaru

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: { sortOrder: "asc" }, // urut sesuai sortOrder
  });
  return Response.json(projects);
}
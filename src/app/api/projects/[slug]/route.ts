import { prisma } from "../../../../lib/prisma";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project) return Response.json({ error: "Project not found" }, { status: 404 });
  return Response.json(project);
}
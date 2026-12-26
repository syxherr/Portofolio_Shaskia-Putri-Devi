import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "../../../lib/prisma";
import styles from "./page.module.css";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // ambil nama project dari alamat
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project) notFound(); // nggak ketemu -> halaman 404

  return (
    <main className={styles.page}>
      <Link href="/#project" className={styles.back}>← Back to projects</Link>

      <h1>{project.title}</h1>
      <p className={styles.tagline}>{project.taglineEn}</p>

      {project.img && <img src={project.img} alt={project.title} className={styles.image} />}

      <h2>Overview</h2>
      <p>{project.descEn}</p>

      {/* cuma tampil kalau kolomnya diisi */}
      {project.problemEn && (
        <>
          <h2>The Problem</h2>
          <p>{project.problemEn}</p>
        </>
      )}

      <h2>My Role</h2>
      <p>{project.role}</p>

      <h2>Stack</h2>
      <p>{project.tech.join(" · ")}</p>

      {project.screenshots.length > 0 && (
        <>
          <h2>Screenshots</h2>
          {project.screenshots.map((src, i) => (
            <img key={src} src={src} alt={`${project.title} screenshot ${i + 1}`} className={styles.image} />
          ))}
        </>
      )}

      <div className={styles.links}>
        {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
        {project.link && <a href={project.link} target="_blank" rel="noreferrer">Open project</a>}
        <a href={`/api/projects/${project.slug}`} target="_blank" rel="noreferrer">Lihat API</a>
      </div>
    </main>
  );
}
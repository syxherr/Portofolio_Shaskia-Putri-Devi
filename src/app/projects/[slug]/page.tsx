import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "../../../lib/prisma";
import styles from "./page.module.css";
import Footer from "../../../components/layout/Footer/Footer";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // ambil nama project dari alamat
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project) notFound(); // nggak ketemu -> halaman 404

  const shots = (list: string[]) =>
    list.length > 0 && (
      <div className={styles.shots}>
        {list.map((src) => (
          <img key={src} src={src} alt={`${project.title} screenshot`} />
        ))}
      </div>
    );

  return (
    <>
<div className={styles.curtain} aria-hidden="true">{project.title}</div>
<main id="home" className={styles.page}>
        <Link href="/#project" className={styles.back}>← Back to projects</Link>

        <div className={styles.hero}>
          <div className={styles.head}>
            <h1 className={styles.title}>{project.title}</h1>
            <div className={styles.tags}>
              {/* Set = buang label kembar, misalnya "UI/UX" dan "UI/UX" */}
              {[...new Set([project.role, project.category])].map((tag, i) => (
                <span key={tag} className={`${styles.tag} ${i === 0 ? styles.tagBlue : styles.tagPurple}`}>{tag}</span>
              ))}
            </div>
            <p className={styles.tagline}>{project.taglineEn}</p>
          </div>

          <dl className={styles.info}>
            <div className={styles.wide}>
              <dt>Tech Stack</dt>
              <dd>{project.tech.join(" · ")}</dd>
            </div>
            {project.link && (
              <div>
                <dt>Take a Peek</dt>
                <dd><a href={project.link} target="_blank" rel="noreferrer">Let&apos;s Go →</a></dd>
              </div>
            )}
          </dl>
        </div>

        {project.img && <img src={project.img} alt={project.title} className={styles.cover} />}

        {project.problemEn && (
  <div className={styles.story}>
    <h2>The Struggle</h2>
    <p>{project.problemEn}</p>
  </div>
)}
{shots(project.screenshots.slice(0, 2))}

<div className={styles.story}>
  <h2>Overview</h2>
  <p>{project.descEn}</p>
</div>
{shots(project.screenshots.slice(2))}


        <div className={styles.links}>
          {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
          <a href={`/api/projects/${project.slug}`} target="_blank" rel="noreferrer">Lihat API</a>
        </div>
      </main>
      <Footer />
    </>
  );
}
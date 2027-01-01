import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import GitHubCard from "./GitHubCard";
import Link from "next/link";
import GitLabCalendar from "./GitLabCalendar";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperCore } from "swiper";
import {
  ChevronsRight,
  ChevronsLeft,
  ChevronsLeftRight,
  SquareArrowOutUpRight,
} from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import styles from "./ProjectCarousel.module.css";
import useScrollReveal from '../../../hooks/useScrollReveal';
import TextType from '../../../styles/Animation/TextType/TextType';
import { motion } from 'motion/react';

type Project = {
  slug: string;
  project: string;
  category: string;
  role: string;
  roleColor: string;
  projectType: string | null;
  projectTypeColor: string | null;
  status: string | null;
  statusColor: string | null;
  tagline: string;
  desc: string;
  tech: string[];
  img: string;
  github: string | null;
  link: string | null;
};

type CardContentProps = {
  p: Project;
  progressRef: (el: HTMLDivElement | null) => void;
};

// set true untuk menampilkan tombol Detail lagi
const SHOW_DETAIL = false;

function CardContent({ p, progressRef }: CardContentProps) {
  return (
    <>
      <div className={styles.imgArea}>
        {p.img ? (
          <img src={p.img} alt={p.project} className={styles.img} />
        ) : (
          <div className={styles.imgPlaceholder}>Still in the Oven 🍳</div>
        )}
        <div className={styles.imgOverlay}>
          {p.status && (
            <span className={`${styles.badgeBeta} ${styles[p.statusColor ?? ""]}`}>
              <span className={`${styles.dot} ${styles[p.statusColor ?? ""]}`} />
              {p.status}
            </span>
          )}
          <h2 className={styles.overlayTitle}>{p.project}</h2>
          <p className={styles.overlaySubtitle}>{p.tagline}</p>
        </div>
      </div>

      <div className={styles.cardBody}>
        {(p.role || p.projectType) && (
          <div className={styles.metaRow}>
            {p.role && (
              <span
                className={`${styles.metaBadge} ${styles[p.roleColor] ?? ""}`}
              >
                {p.role}
              </span>
            )}
            {p.projectType && (
              <span
                className={`${styles.metaBadge} ${styles[p.projectTypeColor ?? ""] ?? ""}`}
              >
                {p.projectType}
              </span>
            )}
          </div>
        )}
        <p className={styles.desc}>{p.desc}</p>
        <div className={styles.techPills}>
          {p.tech.map((t) => (
            <span key={t} className={styles.pill}>
              {t}
            </span>
          ))}
        </div>
          <div className={styles.btnRow}>
            {SHOW_DETAIL && (
              <Link href={`/projects/${p.slug}`} className={`${styles.btn} ${styles.btnOutline}`}>
              Detail
            </Link>
            )}
            {p.status === "On Progress" ? (
              <span
                className={`${styles.btn} ${styles.btnDark} ${styles.btnDisabled}`}
              >
                Under Construction 🚧
              </span>
            ) : (
              p.github && (
                <a
                  href={p.github}
                  className={`${styles.btn} ${styles.btnDark}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                  <ChevronsLeftRight
                    size={17}
                    strokeWidth={2.25}
                    style={{ marginLeft: "3px" }}
                  />
                </a>
              )
            )}
            {p.status === "In Development" ? (
              <span
                className={`${styles.btn} ${styles.btnOutline} ${styles.btnDisabled}`}
              >
                Under Construction 🚧
              </span>
            ) : (
              p.status !== "On Progress" &&
              p.link &&
              p.link.trim() && (
                <a
                  href={p.link}
                  className={`${styles.btn} ${styles.btnOutline}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.category === "UI/UX" ? "View Prototype" : "Visit Website"}
                  <SquareArrowOutUpRight
                    size={16}
                    strokeWidth={2.35}
                    style={{ marginLeft: "3px", color: "#fff" }}
                  />
                </a>
              )
            )}
          </div>
      </div>

      <div className={styles.progressBar}>
        <div ref={progressRef} className={styles.progressFill} />
      </div>
    </>
  );
}
export default function ProjectCarousel() {
  useScrollReveal();
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) =>
        setProjects(
          data.map((d: any) => ({ ...d, project: d.title, tagline: d.taglineEn, desc: d.descEn })),
        ),
      )
      .catch(() => setError(true));
  }, []);

  const [filter, setFilter] = useState("All");
  const [current, setCurrent] = useState(0);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<SwiperCore | null>(null);
  const progressRefs = useRef<(HTMLDivElement | null)[]>([]);

  const categories = useMemo(
    () => ["My Activity", "All", ...new Set(projects.map((p) => p.category))],
    [projects],
  );

  const list = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter, projects],
  );

  const handleFilter = useCallback((cat: string) => {
    setFilter(cat);
    setCurrent(0);
  }, []);


  return (
    <section className={styles.home} id="project">
      <TextType as="p" className="lsLabel" text="> ls ./projects" loop={false} startOnVisible typingSpeed={70} cursorCharacter="_" />
      <motion.h2
  className="heading"
  initial={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, ease: 'easeOut' }}
>
  My <span>Projects</span>
</motion.h2>
      <div className={styles.project}>
        {error && projects.length === 0 && <p role="alert">Failed to load projects.</p>}
        <div className={`${styles.filterRow} sr-top`}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${filter === cat ? styles.filterActive : ""} ${cat === "My Activity" ? styles.phoneOnly : ""}`}
              onClick={() => handleFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filter === "My Activity" ? (
          <div className={`${styles.activityWrapper} sr-bottom`}>
  <GitHubCard />
  <GitLabCalendar />
</div>
        ) : (
          <>
            <div className={`${styles.cardWrapper} sr-bottom`}>
              <button
                ref={prevRef}
                className={`${styles.navLeft} sr-left`}
                aria-label="Previous"
              >
                <ChevronsLeft size={40} />
              </button>

              <Swiper
                key={`${filter}-${list.length}`}
                modules={[Autoplay, Navigation]}
                slidesPerView={1}
                loop={false}
                speed={1500}
                spaceBetween={25}
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                onSwiper={(swiper: SwiperCore) => {
                  swiperRef.current = swiper;
                  setTimeout(() => {
                    if (swiper.navigation) {
                      (swiper.params.navigation as any).prevEl = prevRef.current;
                      (swiper.params.navigation as any).nextEl = nextRef.current;
                      swiper.navigation.init();
                      swiper.navigation.update();
                    }
                  }, 0);
                }}
                onSlideChange={(swiper: SwiperCore) => {
                  setCurrent(swiper.activeIndex);
                  progressRefs.current.forEach((el) => {
                    if (el) el.style.width = "0%";
                  });
                }}
                onAutoplayTimeLeft={(_, __, percentage) => {
                  const idx = swiperRef.current?.activeIndex ?? 0;
                  const el = progressRefs.current[idx];
                  if (el) el.style.width = `${(1 - percentage) * 100}%`;
                }}
                className={styles.slideTrack}
              >
                {list.map((p, i) => (
                  <SwiperSlide key={`${filter}-${i}`}>
                    <div className={styles.card}>
                      <CardContent
                        p={p}
                        progressRef={(el) => (progressRefs.current[i] = el)}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <button
                ref={nextRef}
                className={`${styles.navRight} sr-right`}
                aria-label="Next"
              >
                <ChevronsRight size={40} />
              </button>
            </div>

            <div className={`${styles.dots} sr-top`}>
              {list.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dotBtn} ${i === current ? styles.dotActive : ""}`}
                  onClick={() => {
                    swiperRef.current?.slideTo(i);
                    setCurrent(i);
                  }}
                  aria-label={`Project ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
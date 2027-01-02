import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import useScrollReveal from '../../../hooks/useScrollReveal';
import styles from './Experience.module.css';
import TextType from '../../../styles/Animation/TextType/TextType';

type TimelineItem = {
  tag: string;
  date: string;
  title: string;
  org: string;
  points: string[];
  cert?: { href: string; label: string };
};

const TIMELINE_DATA: TimelineItem[] = [
  {
    tag: 'Internship',
    date: 'Jul 2026 - Present',
    title: 'Full Stack Development Intern',
    org: 'Makers Institute',
    points: [
      'Collaborated with backend developers to integrate frontend features with existing REST APIs using TanStack Query, including loading, error, and caching state.',
      'Mapped and normalized data from multiple systems into one frontend format to avoid mismatches and display errors.',
      'Diagnosed API integration issues (CSP, CORS, server responses) with browser DevTools.',
      'Built REST endpoints and business logic.',
      'Migrated REST endpoints to gRPC, implementing request/response mapping with JavaScript.',
    ],
  },
  {
    tag: 'Elective Courses',
    date: 'Mar 2024 - Jul 2024',
    title: 'Computer and Network Security',
    org: 'IT Learning (web penetration testing)',
    points: [
      'Learned intercepting and testing HTTP requests using Burp Suite.',
      'Studied web exploitation techniques such as SQL Injection, Cross-Site Scripting (XSS), CSRF, and Denial of Service (DoS) simulation.',
      'Performed vulnerability scanning and reconnaissance using Nmap.',
      'Created web vulnerability reports detailing findings, risk assessments, and remediation recommendations.',
    ],
  },
  {
    tag: 'Kampus Merdeka',
    date: 'Agu 2023 - Dec 2023',
    title: 'Android Development',
    org: 'Bangkit Academy — led by Google, Tokopedia, Gojek, & Traveloka',
    points: [
      'Capstone Project: Developed a financial application for recording both income and expenses.',
      'Learned life path and soft skills development to support a professional career.',
      'Relevant Coursework: SOLID Programming Principles, Kotlin Programming, Intermediate Android Development, Building Android Apps with Jetpack Compose, Android Database Integration, and Associate Android Developer Preparation.',
    ],
    cert: { href: 'Bangkit Certificate.pdf', label: 'Certificate' },
  },
];

export default function Experience() {
  useScrollReveal();

  const timelineRef = useRef<HTMLOListElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start center', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => setAtEnd(v > 0.60));

  const { scrollYProgress: lineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.85', 'end 0.85'],
  });

  useMotionValueEvent(lineProgress, 'change', (v) => {
    const el = timelineRef.current;
    if (el && v > Number(el.style.getPropertyValue('--grow'))) {
      el.style.setProperty('--grow', String(v));
    }
  });
  return (
    <section className={styles.experience} id="experience">
      <TextType as="p" className="lsLabel" text="> ls ./experience" loop={false} startOnVisible typingSpeed={70} cursorCharacter="_" />
      <div className={styles.layout}>
        <aside className={styles.left}>
          <div className={`${styles.titleWrap} sr-top`}>
            <AnimatePresence mode="wait">
              <motion.h2
                key={atEnd ? 'end' : 'start'}
                className={`${styles.title} ${atEnd ? styles.titleEnd : ''}`}
                initial={{ opacity: 0, y: -24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.4 }}
              >
                {atEnd ? 'Learning by doing' : 'How I got here'}
              </motion.h2>
            </AnimatePresence>
          </div>

          <div className={`${styles.collegeCard} sr-bottom`}>
            <div className={styles.cardRow}>
              <p className={styles.cardLabel}>College</p>
              <p className={styles.date}>Sep 2021 - Aug 2025</p>
            </div>
            <h3>Universitas Teknologi Bandung</h3>
            <p className={styles.degree}>Bachelor of Informatics Engineering</p>
            <p className={styles.date}>GPA 3.42/4.00</p>
            <ul className={styles.bullets}>
              <li>Thesis: Pembangunan Aplikasi Finfix Untuk Pencatatan Keuangan Berbasis Android.</li>
              <li>Relevant Courses: Web Development, Database, Algorithms, and Computer Networks.</li>
            </ul>

            <div className={styles.divider} />

            <div className={styles.cardRow}>
              <p className={styles.cardLabel}>Organization</p>
              <p className={styles.date}>Mar 2024 - Jan 2025</p>
            </div>
            <p className={styles.orgName}>Informatics Engineering Student Association (HIMATIF)</p>
            <p className={styles.orgRole}>Creative Media Staff (KOMINFO)</p>
            <a
              href="Surat Keputusan.pdf"
              target="_blank"
              rel="noreferrer"
              className={`${styles.certBtn} cursor-target`}
            >
              Organization Doc
            </a>
          </div>
        </aside>

        <ol className={styles.timeline} ref={timelineRef}>
          {TIMELINE_DATA.map((item, i) => {
            const [start, end] = item.date.split(' - ');
            const [first, ...rest] = item.title.split(' ');

            return (
              <li className={styles.item} key={i}>
                <motion.span
                  className={styles.dot}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                />
                <div className={`${styles.card} sr-right`}>
                  <p className={styles.meta}>
                    <span>{item.tag}</span> | {start} -{' '}
                    {end === 'Present' ? (
                      <span className={styles.presentHighlight}>Present</span>
                    ) : (
                      end
                    )}
                  </p>

                  <h3 className={styles.role}>
                    <span>{first}</span> {rest.join(' ')}
                  </h3>
                  <p className={styles.company}>{item.org}</p>

                  <ul className={styles.points}>
                    {item.points.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>

                  {item.cert && (
                    <a
                      href={item.cert.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`${styles.certBtn} cursor-target`}
                    >
                      {item.cert.label}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
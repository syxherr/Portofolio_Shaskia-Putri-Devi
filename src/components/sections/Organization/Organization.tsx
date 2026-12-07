import styles from './Organization.module.css';

export default function Organization() {
  return (
    <section className={styles.organization} id="organization">
      <h2 className="heading sr-top">Organization</h2>
      <h4 className="sr-top">
        <span>Informatics</span> Engineering Student Association (HIMATIF)
      </h4>
      <h3 className="sr-right">
        <span>Creative Media</span> Staff (KOMINFO)
      </h3>
      <p className="sr-bottom">Mar 2024 - Jan 2025</p>
      <ul className="sr-right">
        <li>Managed and created promotional content for HIMATIF’s TikTok and Instagram accounts.</li>
        <li>Planned, coordinated, and ran organizational events through final evaluation.</li>
        <li>Led a team at an organizational event, overseeing tasks and coordinating members.</li>
      </ul>
      <a href="Surat Keputusan.pdf" target="_blank" rel="noreferrer" className={`${styles.docBtn} sr-bottom`}>
        Documentation
      </a>
    </section>
  );
}
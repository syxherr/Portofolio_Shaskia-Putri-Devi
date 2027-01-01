import { useState, type ReactNode } from 'react';
import type { IconType } from 'react-icons';
import {
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNpm,
  FaFigma,
  FaCodeBranch,
  FaGithub,
  FaMicrosoft,
  FaLinux,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiMui,
  SiFramer,
  SiCssmodules,
  SiReactquery,
  SiPostman,
  SiSwagger,
  SiTrello,
  SiJira,
  SiObsstudio,
  SiNotion,
} from 'react-icons/si';
import {
  LuRoute,
  LuWebhook,
  LuBoxes,
  LuPencilRuler,
  LuFileText,
  LuComponent,
  LuMonitorSmartphone,
  LuSparkles,
  LuBrush,
  LuDatabase,
  LuLayoutDashboard,
  LuCodeXml,
  LuFilm,
  LuNetwork,
  LuWorkflow,
  LuShieldCheck,
} from 'react-icons/lu';
import { ChevronsLeftRight } from 'lucide-react';
import AnimatedList from '../../../ui/AnimatedList/AnimatedList';
import styles from './Skills.module.css';
import GitHubCard from '../Projects/GitHubCard';
import GitLabCalendar from '../Projects/GitLabCalendar';
import TextType from '../../../styles/Animation/TextType/TextType';

type Skill = { name: string; icon?: IconType };
type Group = { title: string; items: Skill[] };

const GROUPS: Group[] = [
  {
    title: 'Web foundations',
    items: [
      { name: 'JavaScript', icon: FaJs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'HTML', icon: FaHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
    ],
  },
  {
    title: 'UI development',
    items: [
      { name: 'Component-based UI', icon: LuComponent },
      { name: 'Responsive layout', icon: LuMonitorSmartphone },
      { name: 'UI animation', icon: LuSparkles },
      { name: 'Scoped styling', icon: LuBrush },
    ],
  },
  {
    title: 'Routing & data',
    items: [
      { name: 'Client-side routing', icon: LuRoute },
      { name: 'Server state management', icon: LuDatabase },
      { name: 'API integration', icon: LuWebhook },
      { name: 'API development (REST, gRPC)', icon: LuNetwork },
      { name: 'State management', icon: LuDatabase },
    ],
  },
  {
    title: 'Development workflow',
    items: [
      { name: 'Version Control', icon: FaCodeBranch },
      { name: 'Testing (QA)', icon: LuShieldCheck },
      { name: 'CI/CD pipeline', icon: LuWorkflow }
    ],
  },
  {
    title: 'Design & documentation',
    items: [
      { name: 'UI/UX design', icon: LuPencilRuler },
      { name: 'Wireframing & prototyping', icon: LuLayoutDashboard },
      { name: 'Technical documentation', icon: LuFileText },
    ],
  },
  
];

const TOOLS = [
  { icon: <LuCodeXml size={23} />, title: 'Antigravity', description: 'AI code editor' },
  { icon: <FaGithub size={23} />, title: 'GitHub / GitLab', description: 'Version control' },
  { icon: <FaReact size={23} />, title: 'React', description: 'UI library' },
  { icon: <SiMui size={23} />, title: 'MUI', description: 'Component library' },
  { icon: <SiFramer size={23} />, title: 'Motion', description: 'Animation library' },
  { icon: <SiCssmodules size={23} />, title: 'CSS Modules', description: 'Scoped styling' },
  { icon: <LuRoute size={23} />, title: 'TanStack Router', description: 'Routing' },
  { icon: <SiReactquery size={23} />, title: 'TanStack Query', description: 'Server state' },
  { icon: <LuBoxes size={23} />, title: '@nxweb/react', description: 'Framework' },
  { icon: <FaNpm size={23} />, title: 'npm', description: 'Package manager' },
  { icon: <SiPostman size={23} />, title: 'Postman', description: 'API testing' },
  { icon: <SiSwagger size={23} />, title: 'Swagger', description: 'API docs' },
  { icon: <FaFigma size={23} />, title: 'Figma', description: 'UI/UX design' },
  { icon: <SiNotion size={23} />, title: 'Notion', description: 'Notes & docs' },
  { icon: <SiTrello size={23} />, title: 'Trello', description: 'Task tracking' },
  { icon: <SiJira size={23} />, title: 'Jira', description: 'Task tracking' },
  { icon: <FaLinux size={23} />, title: 'Linux', description: 'Operating system' },
  { icon: <FaMicrosoft size={23} />, title: 'Microsoft Office', description: 'Documents' },
  { icon: <SiObsstudio size={23} />, title: 'OBS Studio', description: 'Screen recording' },
  { icon: <LuFilm size={23} />, title: 'Premiere Pro', description: 'Video editing' },
];

function TerminalCard({ path, className = '', children }: { path: string; className?: string; children: ReactNode }) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.cardBar}>
        <i />
        <i />
        <i />
        <p>{path}</p>
      </div>
      <div className={styles.cardBody}>{children}</div>
    </div>
  );
}

function Chip({ name, icon: Icon }: Skill) {
  return (
    <li className={styles.chip}>
      {Icon && <Icon aria-hidden />}
      {name}
    </li>
  );
}

export default function Skills() {
  const [tab, setTab] = useState<'GitLab' | 'GitHub'>('GitLab');

  const tabs = (
    <div className={styles.tabs}>
      {(['GitLab', 'GitHub'] as const).map((name) => (
        <button
          key={name}
          type="button"
          className={styles.tab}
          aria-pressed={tab === name}
          onClick={() => setTab(name)}
        >
          {name}
          <ChevronsLeftRight size={17} strokeWidth={2.25} aria-hidden />
        </button>
      ))}
    </div>
  );

  return (
    <section className={styles.skills} id="skills">
      <div className={`${styles.intro} sr-top`}>
        <TextType as="p" className="lsLabel" text="> ls ./skills" loop={false} startOnVisible typingSpeed={70} cursorCharacter="_" />
        <h2 className="heading">Skills</h2>
        <p className={styles.lead}>The technologies and tools I work with</p>
      </div>

      <div className={`${styles.layout} sr-bottom`}>
        <TerminalCard path="~/shas/tools" className={styles.toolsCard}>
          <AnimatedList
            items={TOOLS}
            theme="dark"
            frame={false}
            width="100%"
            maxHeight={300}
            accentColor="#a78bfa"
            animation="slide"
            animateOnce
          />
        </TerminalCard>

        <div className={styles.activity}>
          <div className={styles.panel} hidden={tab !== 'GitLab'}><GitLabCalendar tabs={tabs} /></div>
          <div className={styles.panel} hidden={tab !== 'GitHub'}><GitHubCard tabs={tabs} /></div>
        </div>
      </div>

      <TerminalCard path="~/shas/skills" className={`${styles.skillsCard} sr-bottom`}>
          <div className={styles.groups}>
            {GROUPS.map((group, i) => (
              <div className={styles.group} key={group.title}>
                <div className={styles.groupHead}>
                  <h3>{group.title}</h3>
                  <em>{String(i + 1).padStart(2, '0')}</em>
                </div>
                <ul className={styles.chips}>
                  {group.items.map((s) => (
                    <Chip key={s.name} {...s} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
      </TerminalCard>
    </section>
  );
}
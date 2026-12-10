import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  BookOpen, ChartNoAxesCombined, Compass, ExternalLink, FolderOpen, Globe2,
  GraduationCap, Landmark, LibraryBig, Microscope, Scale, UsersRound,
} from 'lucide-react';
import { schoolGroups, units } from './data/archiveData.js';
import './styles.css';

const unitIcons = [Scale, ChartNoAxesCombined, UsersRound, Globe2, Compass];
const filters = [
  { id: 'all', label: '전체' },
  { id: 'middle', label: '중학교' },
  { id: 'high', label: '고등학교' },
];
const title = '기린T의 사회연구소 아카이브';
const newWindow = { target: '_blank', rel: 'noopener noreferrer' };
const sampleUrl = (item) => item.url || `?sample=${encodeURIComponent(item.id)}`;
const count = (number) => String(number).padStart(2, '0');

function Brand() {
  return <a className="brand" href="./"><img src="./giraffe.svg" alt="" width="42" height="42" /><span>{title}</span></a>;
}

function Header({ samplePage }) {
  const prefix = samplePage ? './' : '';
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav aria-label="주요 메뉴">
          <a href={`${prefix}#lab`}><Microscope size={17} />수업 웹앱 연구소</a>
          <a href={`${prefix}#archive`}><FolderOpen size={17} />학생 탐구 아카이브</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero-art" src="./hero-giraffe.webp" alt="책과 지구본을 살펴보는 안경 쓴 기린 선생님" fetchPriority="high" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <p className="hero-eyebrow"><span aria-hidden="true" />GIRAFFE T’S SOCIAL STUDIES LAB ARCHIVE</p>
        <h1 id="hero-title">기린T의 사회연구소<br /><em>아카이브</em></h1>
        <p className="hero-description">정치·법·경제·사회문화, 그리고<br className="hero-break" /> 역사와 지리를 잇는 탐구 공간</p>
        <a className="hero-button" href="#lab"><BookOpen size={18} /> 수업 웹앱 둘러보기</a>
      </motion.div>
    </section>
  );
}

function SectionHeading({ id, icon: Icon, children, description, theme }) {
  return (
    <div className="section-heading">
      <span className={`section-icon palette-${theme}`}><Icon size={25} /></span>
      <div>
        <h2 id={id}>{children}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function AppCard({ app, unit, Icon }) {
  return (
    <motion.article layout className={`app-card palette-${unit.theme}`}>
      <span className="app-icon"><Icon size={24} strokeWidth={1.75} /></span>
      <div className="app-content">
        <h4>{app.title}</h4>
        <p>{app.description}</p>
        <div className="app-bottom">
          <ul className="tags" aria-label="관련 교과와 주제">{app.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          <a className="open-app" href={sampleUrl(app)} {...newWindow} aria-label={`${app.title} 바로가기 (새 창)`}>바로가기 <ExternalLink size={15} /></a>
        </div>
      </div>
    </motion.article>
  );
}

function WebAppLab() {
  const [selected, setSelected] = useState(0);
  const unit = units[selected];
  const Icon = unitIcons[selected];

  function handleKeys(event) {
    const keys = { ArrowRight: (selected + 1) % units.length, ArrowLeft: (selected + units.length - 1) % units.length, Home: 0, End: units.length - 1 };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const next = keys[event.key];
    setSelected(next);
    document.getElementById(`tab-${units[next].id}`).focus();
  }

  return (
    <section className="content-section lab" id="lab" aria-labelledby="lab-title">
      <SectionHeading id="lab-title" icon={Microscope} theme="mint" description="단원별로 정리한 인터랙티브 사회과 수업 도구를 만나보세요.">수업 웹앱 연구소</SectionHeading>
      <div className="unit-tabs" role="tablist" aria-label="사회과 단원" onKeyDown={handleKeys}>
        {units.map((entry, index) => {
          const TabIcon = unitIcons[index];
          return (
            <button key={entry.id} type="button" role="tab" id={`tab-${entry.id}`} aria-controls="unit-panel"
              aria-selected={index === selected} tabIndex={index === selected ? 0 : -1}
              className={`unit-tab palette-${entry.theme}`} onClick={() => setSelected(index)}>
              <span className="tab-icon"><TabIcon size={20} strokeWidth={1.85} /></span>
              <span><small>{index + 1}단원</small><strong>{entry.name}</strong></span>
            </button>
          );
        })}
      </div>
      <div id="unit-panel" role="tabpanel" tabIndex={0} aria-labelledby={`tab-${unit.id}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={unit.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.16 }} className={`unit-panel palette-${unit.theme}`}>
            <div className="panel-heading"><h3>{unit.focus}</h3><span>웹앱 {unit.apps.length}개</span></div>
            <div className="app-grid grid gap-4 md:grid-cols-2">
              {unit.apps.map((app) => <AppCard key={app.id} app={app} unit={unit} Icon={Icon} />)}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function SchoolArchive() {
  const [filter, setFilter] = useState('all');
  const visible = schoolGroups.filter((group) => filter === 'all' || group.id === filter);

  return (
    <section className="content-section archive" id="archive" aria-labelledby="archive-title">
      <div className="archive-heading">
        <SectionHeading id="archive-title" icon={LibraryBig} theme="yellow" description="사회과에서 출발한 학생들의 질문과 탐구 결과를 모았습니다.">학생 탐구 아카이브</SectionHeading>
        <div className="segmented" role="group" aria-label="학교급 필터">
          {filters.map(({ id, label }) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{visible.reduce((total, group) => total + group.projects.length, 0)}개 작품</p>
      <motion.div layout className="school-groups">
        <AnimatePresence initial={false}>
          {visible.map((group) => (
            <motion.section layout="position" key={group.id} aria-labelledby={`school-${group.id}`}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }} className={`school palette-${group.theme}`}>
              <div className="school-heading">
                <span className="school-icon">{group.id === 'middle' ? <GraduationCap size={20} /> : <Landmark size={18} />}</span>
                <h3 id={`school-${group.id}`}>{group.name}</h3><span className="school-count">{count(group.projects.length)}개 작품</span>
              </div>
              <ul className="project-grid grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
                {group.projects.map((project) => (
                  <li key={project.id}>
                    <a className="project-card" href={sampleUrl(project)} {...newWindow} aria-label={`${project.title} 결과물 보기 (새 창)`}>
                      <span className="project-school">{group.name}</span>
                      <h4>{project.title}</h4>
                      <div className="project-bottom"><span className="project-meta"><span>{project.grade}</span><span>{project.topic}</span></span><ExternalLink size={16} /></div>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.section>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function SamplePage({ id }) {
  const unit = units.find((entry) => entry.apps.some((app) => app.id === id));
  const group = schoolGroups.find((entry) => entry.projects.some((project) => project.id === id));
  const app = unit?.apps.find((entry) => entry.id === id);
  const project = group?.projects.find((entry) => entry.id === id);
  const item = app || project;
  document.title = item ? `${item.title} | ${title}` : title;

  return (
    <main className="shell sample-main" id="main">
      <article className={`sample-card palette-${unit?.theme || group?.theme || 'mint'}`}>
        <p className="project-school">{app ? '예시 웹앱' : project ? '예시 학생 작품' : '자료 안내'}</p>
        <h1>{item?.title || '자료를 찾을 수 없습니다'}</h1>
        {app && <><p>{app.description}</p><h2>탐구 활동</h2><p>{app.prompt}</p></>}
        {project && <p>{group.name} · {project.grade} · {project.topic}</p>}
        <p className="sample-note">{item ? '이 페이지는 예시 자료입니다. 교사가 실제 자료 링크를 등록하면 카드에서 해당 자료를 열 수 있습니다.' : '아카이브에서 자료를 다시 선택해 주세요.'}</p>
        <a className="hero-button" href={app ? './#lab' : './#archive'}><FolderOpen size={18} />아카이브로 돌아가기</a>
      </article>
    </main>
  );
}

function App() {
  const sample = new URLSearchParams(window.location.search).get('sample');
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <Header samplePage={sample !== null} />
      {sample === null ? <main className="shell" id="main"><Hero /><WebAppLab /><SchoolArchive /></main> : <SamplePage id={sample} />}
      <footer className="site-footer"><div className="shell footer-inner"><Brand /><p>Giraffe T’s Social Studies Lab Archive</p></div></footer>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App />);

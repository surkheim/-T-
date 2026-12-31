import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  BookOpen, ChartNoAxesCombined, Compass, ExternalLink, FolderOpen, Globe2,
  Microscope, Scale, UsersRound,
} from 'lucide-react';
import { units } from './data/archiveData.js';
import './styles.css';

const unitIcons = [Scale, ChartNoAxesCombined, UsersRound, Globe2, Compass];
const title = '기린T의 사회연구소 아카이브';
const newWindow = { target: '_blank', rel: 'noopener noreferrer' };
const sampleUrl = (item) => item.url || `?sample=${encodeURIComponent(item.id)}`;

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
  const CardHeading = unit.focus ? 'h4' : 'h3';
  return (
    <motion.article layout className={`app-card palette-${unit.theme}`}>
      <span className="app-icon"><Icon size={24} strokeWidth={1.75} /></span>
      <div className="app-content">
        <CardHeading>{app.title}</CardHeading>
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
            <div className="panel-heading">{unit.focus && <h3>{unit.focus}</h3>}<span>웹앱 {unit.apps.length}개</span></div>
            <div className="app-grid grid gap-4 md:grid-cols-2">
              {unit.apps.map((app) => <AppCard key={app.id} app={app} unit={unit} Icon={Icon} />)}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function SamplePage({ id }) {
  const unit = units.find((entry) => entry.apps.some((app) => app.id === id));
  const app = unit?.apps.find((entry) => entry.id === id);
  document.title = app ? `${app.title} | ${title}` : title;

  return (
    <main className="shell sample-main" id="main">
      <article className={`sample-card palette-${unit?.theme || 'mint'}`}>
        <p className="sample-label">{app ? '예시 웹앱' : '자료 안내'}</p>
        <h1>{app?.title || '자료를 찾을 수 없습니다'}</h1>
        {app && <><p>{app.description}</p><h2>탐구 활동</h2><p>{app.prompt}</p></>}
        <p className="sample-note">{app ? '이 페이지는 예시 자료입니다. 교사가 실제 자료 링크를 등록하면 카드에서 해당 자료를 열 수 있습니다.' : '아카이브에서 자료를 다시 선택해 주세요.'}</p>
        <a className="hero-button" href="./#lab"><FolderOpen size={18} />아카이브로 돌아가기</a>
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
      {sample === null ? <main className="shell" id="main"><Hero /><WebAppLab /></main> : <SamplePage id={sample} />}
      <footer className="site-footer"><div className="shell footer-inner"><Brand /><p>Giraffe T’s Social Studies Lab Archive</p></div></footer>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App />);

import { useMemo, useState } from 'react'
import './App.css'
import { Quiz } from './components/Quiz'

type LearningPath = { title: string; icon: string; accent: string; progress: number; completed: number; total: number; description: string }

const paths: LearningPath[] = [
  { title: 'Coding Foundations', icon: '⌘', accent: 'violet', progress: 62, completed: 4, total: 13, description: 'Build your mental model of code.' },
  { title: 'Software Engineering', icon: '⌥', accent: 'blue', progress: 30, completed: 2, total: 13, description: 'Learn how real projects come together.' },
  { title: 'Cloud & Deployment', icon: '☁', accent: 'orange', progress: 15, completed: 1, total: 13, description: 'Ship and operate reliable software.' },
  { title: 'AI Engineering', icon: '✦', accent: 'pink', progress: 10, completed: 1, total: 13, description: 'Understand the systems behind AI apps.' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('Home')
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null)
  const [quizOpen, setQuizOpen] = useState(false)
  const xp = Number(localStorage.getItem('learnflow-xp') ?? 120)
  const overallMastery = useMemo(() => Math.round(paths.reduce((total, path) => total + path.progress, 0) / paths.length), [])
  if (quizOpen) return <Quiz onClose={() => setQuizOpen(false)} />
  if (selectedPath) return <PathPage path={selectedPath} back={() => setSelectedPath(null)} />
  if (activeTab === 'Learn') return <LearnPage paths={paths} openPath={setSelectedPath} activeTab={activeTab} setActiveTab={setActiveTab} />
  if (activeTab === 'Progress') return <ProgressPage xp={xp} activeTab={activeTab} setActiveTab={setActiveTab} />
  if (activeTab === 'Profile') return <ProfilePage xp={xp} activeTab={activeTab} setActiveTab={setActiveTab} />

  return <main className="app-shell"><section className="dashboard">
    <header className="topbar"><div><p className="eyebrow">YOUR DAILY LEARNING</p><h1>Ready to learn?</h1></div><button className="avatar" aria-label="Open profile">M</button></header>
    <section className="stats" aria-label="Your learning stats">
      <div><span className="flame">♨</span><strong>3</strong><small>day streak</small></div><div><span className="bolt">✦</span><strong>{xp}</strong><small>total XP</small></div><div><span className="target">◎</span><strong>{overallMastery}%</strong><small>mastery</small></div>
    </section>
    <SectionTitle title="Continue learning" action="See all" />
    <article className="continue-card"><div className="continue-top"><span>CODING FOUNDATIONS</span><b>LEVEL 3</b></div><div className="continue-body"><i>↳</i><div><h3>Return Values</h3><p>How functions send results back.</p></div></div><Progress value={42} dark /><button className="primary-button" onClick={() => setQuizOpen(true)}>Continue <span>→</span></button></article>
    <SectionTitle title="Learning paths" subtitle="Pick up where you left off" />
    <section className="path-grid">{paths.map((path) => <button className={`path-card ${path.accent}`} key={path.title} onClick={() => setSelectedPath(path)}><div className="path-card-top"><i>{path.icon}</i><span>→</span></div><h3>{path.title}</h3><p>{path.completed} of {path.total} topics completed</p><Progress value={path.progress} /><b>{path.progress}%</b></button>)}</section>
    <SectionTitle title="Custom learning" subtitle="Personalize your path" />
    <section className="coming-soon">{['＋ Add a topic', '⌘ Paste code', '↗ Import repository'].map((feature) => <button disabled key={feature}><span>{feature}</span><em>COMING SOON</em></button>)}</section>
  </section><BottomNav active={activeTab} onSelect={setActiveTab} /></main>
}

function PathPage({ path, back }: { path: LearningPath; back: () => void }) {
  const topics = ['Variables & Values', 'Functions', 'Return Values', 'Objects & Methods']
  return <main className="app-shell"><section className="dashboard path-page"><button className="back-button" onClick={back}>← Back to home</button><i className={`path-logo ${path.accent}`}>{path.icon}</i><p className="eyebrow">LEARNING PATH</p><h1>{path.title}</h1><p className="intro">{path.description}</p><div className="big-progress"><Progress value={path.progress} /><b>{path.progress}% complete</b></div><h2>Your progression</h2><div className="topic-map">{topics.map((topic, index) => <article className={`topic ${index === 3 ? 'locked' : ''}`} key={topic}><i>{index === 3 ? '🔒' : index + 1}</i><div><h3>{topic}</h3><p>{index < 2 ? 'Completed · Great work!' : index === 2 ? 'In progress · 42% mastery' : 'Reach 70% in Return Values to unlock'}</p></div><b>{index < 2 ? '✓' : index === 2 ? '→' : '🔒'}</b></article>)}</div></section><BottomNav active="Learn" onSelect={() => undefined} /></main>
}

function LearnPage({ paths, openPath, activeTab, setActiveTab }: { paths: LearningPath[]; openPath: (path: LearningPath) => void; activeTab: string; setActiveTab: (tab: string) => void }) { return <main className="app-shell"><section className="dashboard"><p className="eyebrow">CURRICULUM</p><h1>Learn</h1>{paths.map(path => <button className="topic" key={path.title} onClick={() => openPath(path)}><i>{path.icon}</i><div><h3>{path.title}</h3><p>{path.completed} of {path.total} topics · {path.progress}% complete</p></div><b>→</b></button>)}</section><BottomNav active={activeTab} onSelect={setActiveTab} /></main> }
function ProgressPage({ xp, activeTab, setActiveTab }: { xp: number; activeTab: string; setActiveTab: (tab: string) => void }) { return <main className="app-shell"><section className="dashboard"><p className="eyebrow">YOUR PROGRESS</p><h1>Progress</h1><div className="stats"><div><strong>{xp}</strong><small>total XP</small></div><div><strong>3</strong><small>levels done</small></div><div><strong>29%</strong><small>mastery</small></div></div><SectionTitle title="By learning path" />{paths.map(path => <section key={path.title}><p>{path.title} · {path.progress}%</p><Progress value={path.progress} /></section>)}</section><BottomNav active={activeTab} onSelect={setActiveTab} /></main> }
function ProfilePage({ xp, activeTab, setActiveTab }: { xp: number; activeTab: string; setActiveTab: (tab: string) => void }) { return <main className="app-shell"><section className="dashboard"><p className="eyebrow">PROFILE</p><h1>Melika</h1><SectionTitle title={`${xp} XP · Level 2`} /><section className="topic"><i>♨</i><div><h3>3 day streak</h3><p>Keep going to make it four.</p></div></section><button className="primary-button" onClick={() => { localStorage.clear(); window.location.reload() }}>Reset local progress</button></section><BottomNav active={activeTab} onSelect={setActiveTab} /></main> }

function Progress({ value, dark = false }: { value: number; dark?: boolean }) { return <div className={`progress ${dark ? 'dark' : ''}`}><i style={{ width: `${value}%` }} /></div> }
function SectionTitle({ title, action, subtitle }: { title: string; action?: string; subtitle?: string }) { return <header className="section-title"><h2>{title}</h2>{action ? <button>{action}</button> : <span>{subtitle}</span>}</header> }
function BottomNav({ active, onSelect }: { active: string; onSelect: (tab: string) => void }) { return <nav className="bottom-nav">{[['⌂','Home'], ['▱','Learn'], ['◔','Progress'], ['☺','Profile']].map(([icon, tab]) => <button className={active === tab ? 'active' : ''} onClick={() => onSelect(tab)} key={tab}><i>{icon}</i>{tab}</button>)}</nav> }

import { useMemo, useState } from 'react'
import './App.css'
import { Quiz } from './components/Quiz'

type LearningPath = { title: string; icon: string; accent: string; progress: number; completed: number; total: number; description: string }

const paths: LearningPath[] = [
  { title: 'Python Foundations', icon: '⌘', accent: 'violet', progress: 62, completed: 6, total: 22, description: 'Read and write Python used in real AI platform workflows.' },
  { title: 'Software Engineering', icon: '⌥', accent: 'blue', progress: 30, completed: 2, total: 13, description: 'Learn how real projects come together.' },
  { title: 'AWS & Deployment', icon: '☁', accent: 'orange', progress: 15, completed: 1, total: 17, description: 'Deploy, secure, and observe AI platform services.' },
  { title: 'Agentic AI', icon: '✦', accent: 'pink', progress: 10, completed: 1, total: 14, description: 'Design, evaluate, and observe reliable AI agents.' },
]

const curriculum: Record<string, { section: string; topics: string[] }[]> = {
  'Python Foundations': [{ section: 'Core Python', topics: ['Variables & Values', 'Data Types', 'Lists', 'Dictionaries', 'Conditionals', 'Loops'] }, { section: 'Functions & Execution', topics: ['Functions', 'Parameters & Arguments', 'Return Values', 'Scope', 'Execution Order', 'Nested Calls'] }, { section: 'Objects & Structure', topics: ['Objects', 'Classes', 'Methods', 'Attributes', 'Imports & Modules', 'Exceptions'] }, { section: 'Applied Python', topics: ['JSON', 'Reading SDK-style Code', 'Following Variables', 'Debugging Python'] }],
  'Software Engineering': [{ section: 'Local Development', topics: ['Files & Folders', 'Running Python', 'Virtual Environments', 'Packages & Dependencies', 'Project Structure'] }, { section: 'Git', topics: ['Git Basics', 'Branches', 'Commits', 'Pull Requests', 'Merge Conflicts', 'Local vs Remote'] }, { section: 'APIs', topics: ['API Basics', 'HTTP', 'Request Anatomy', 'Response Anatomy', 'Authentication'] }, { section: 'Debugging & Config', topics: ['Environment Variables', 'Config Files', 'Logging', 'Unit Testing', 'Mocking'] }],
  'AWS & Deployment': [{ section: 'AWS Foundations', topics: ['AWS Accounts', 'Regions', 'Credentials', 'AWS Session', 'AWS Clients', 'ARNs'] }, { section: 'IAM', topics: ['IAM Basics', 'IAM Roles', 'IAM Policies', 'Access Denied Debugging'] }, { section: 'Terraform', topics: ['Infrastructure as Code', 'Terraform Resources', 'Terraform Variables', 'Terraform Plan', 'Terraform Apply', 'Terraform State'] }],
  'Agentic AI': [{ section: 'Agent Building Blocks', topics: ['LLM Basics', 'Prompts', 'Tokens', 'Context Windows', 'Structured Outputs'] }, { section: 'Agents & Tools', topics: ['Tool Calling', 'AI Agents', 'MCP', 'Agent Runtime', 'Orchestration'] }, { section: 'Evaluation & Observability', topics: ['Evaluation Pipelines', 'LLM-as-a-Judge', 'Test Cases', 'Traces & Spans', 'OpenTelemetry'] }],
}

export default function App() {
  const [activeTab, setActiveTab] = useState('Home')
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null)
  const [quizOpen, setQuizOpen] = useState(false)
  const [activeTopic, setActiveTopic] = useState('Return Values')
  const xp = Number(localStorage.getItem('learnflow-xp') ?? 120)
  const overallMastery = useMemo(() => Math.round(paths.reduce((total, path) => total + path.progress, 0) / paths.length), [])
  if (quizOpen) return <Quiz topic={activeTopic} onClose={() => setQuizOpen(false)} />
  if (selectedPath) return <PathPage path={selectedPath} back={() => setSelectedPath(null)} onStart={(topic) => { setActiveTopic(topic); setQuizOpen(true) }} />
  if (activeTab === 'Learn') return <LearnPage paths={paths} openPath={setSelectedPath} activeTab={activeTab} setActiveTab={setActiveTab} />
  if (activeTab === 'Daily') return <DailyPage activeTab={activeTab} setActiveTab={setActiveTab} start={() => { setActiveTopic('LLM Basics'); setQuizOpen(true) }} />
  if (activeTab === 'Progress') return <ProgressPage xp={xp} activeTab={activeTab} setActiveTab={setActiveTab} />
  if (activeTab === 'Profile') return <ProfilePage xp={xp} activeTab={activeTab} setActiveTab={setActiveTab} />

  return <main className="app-shell"><section className="dashboard">
    <header className="topbar"><div><p className="eyebrow">YOUR DAILY LEARNING</p><h1>Ready to learn?</h1></div><button className="avatar" aria-label="Open profile">M</button></header>
    <section className="stats" aria-label="Your learning stats">
      <div><span className="flame">♨</span><strong>3</strong><small>day streak</small></div><div><span className="bolt">✦</span><strong>{xp}</strong><small>total XP</small></div><div><span className="target">◎</span><strong>{overallMastery}%</strong><small>mastery</small></div>
    </section>
    <SectionTitle title="Continue learning" action="See all" />
    <article className="continue-card"><div className="continue-top"><span>PYTHON FOUNDATIONS</span><b>LEVEL 3</b></div><div className="continue-body"><i>↳</i><div><h3>Return Values</h3><p>How functions send results back.</p></div></div><Progress value={42} dark /><button className="primary-button" onClick={() => { setActiveTopic('Return Values'); setQuizOpen(true) }}>Continue <span>→</span></button></article>
    <SectionTitle title="Learning paths" subtitle="Pick up where you left off" />
    <section className="path-grid">{paths.map((path) => <button className={`path-card ${path.accent}`} key={path.title} onClick={() => setSelectedPath(path)}><div className="path-card-top"><i>{path.icon}</i><span>→</span></div><h3>{path.title}</h3><p>{path.completed} of {path.total} topics completed</p><Progress value={path.progress} /><b>{path.progress}%</b></button>)}</section>
    <SectionTitle title="Custom learning" subtitle="Personalize your path" />
    <section className="coming-soon">{['＋ Add a topic', '⌘ Paste code', '↗ Import repository'].map((feature) => <button disabled key={feature}><span>{feature}</span><em>COMING SOON</em></button>)}</section>
  </section><BottomNav active={activeTab} onSelect={setActiveTab} /></main>
}

function PathPage({ path, back, onStart }: { path: LearningPath; back: () => void; onStart: (topic: string) => void }) {
  const sections = curriculum[path.title]
  let index = 0
  return <main className="app-shell"><section className="dashboard path-page"><button className="back-button" onClick={back}>← Back to home</button><i className={`path-logo ${path.accent}`}>{path.icon}</i><p className="eyebrow">LEARNING PATH</p><h1>{path.title}</h1><p className="intro">{path.description}</p><div className="big-progress"><Progress value={path.progress} /><b>{path.progress}% complete</b></div><div className="topic-map">{sections.map(group => <section key={group.section}><p className="eyebrow">{group.section}</p>{group.topics.map(topic => { const current = index++; return <button className="topic" key={topic} onClick={() => onStart(topic)}><i>{current + 1}</i><div><h3>{topic}</h3><p>{current < path.completed ? 'Completed · Review quiz' : 'Available now · Start quiz'}</p></div><b>{current < path.completed ? '✓' : '→'}</b></button>})}</section>)}</div></section><BottomNav active="Learn" onSelect={() => undefined} /></main>
}

function LearnPage({ paths, openPath, activeTab, setActiveTab }: { paths: LearningPath[]; openPath: (path: LearningPath) => void; activeTab: string; setActiveTab: (tab: string) => void }) { return <main className="app-shell"><section className="dashboard"><p className="eyebrow">CURRICULUM</p><h1>Learn</h1>{paths.map(path => <button className="topic" key={path.title} onClick={() => openPath(path)}><i>{path.icon}</i><div><h3>{path.title}</h3><p>{path.completed} of {path.total} topics · {path.progress}% complete</p></div><b>→</b></button>)}</section><BottomNav active={activeTab} onSelect={setActiveTab} /></main> }
function DailyPage({ activeTab, setActiveTab, start }: { activeTab: string; setActiveTab: (tab: string) => void; start: () => void }) { const enable = async () => { if (!('serviceWorker' in navigator) || !('PushManager' in window) || Notification.permission === 'denied') return; const permission = await Notification.requestPermission(); if (permission !== 'granted') return; const registration = await navigator.serviceWorker.register('/push-sw.js', { scope: '/push/' }); const key = import.meta.env.VITE_VAPID_PUBLIC_KEY; if (!key) return; const bytes = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), character => character.charCodeAt(0)); const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes }); await fetch('/api/subscribe', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(subscription) }) }; return <main className="app-shell"><section className="dashboard"><p className="eyebrow">DAILY LESSON</p><h1>One useful idea a day.</h1><p className="intro">Today’s lesson: distinguish an LLM from an agent, then test yourself with a short quiz.</p><article className="continue-card"><div className="continue-top"><span>AGENTIC AI</span><b>5 MINUTES</b></div><div className="continue-body"><i>✦</i><div><h3>LLM Basics</h3><p>Models, agents, and runtime behavior.</p></div></div><button className="primary-button" onClick={start}>Start today’s lesson →</button></article><SectionTitle title="Daily reminder" /><p className="intro">Enable daily push reminders for your installed LearnFlow app.</p><button className="primary-button" onClick={enable}>Enable notifications</button></section><BottomNav active={activeTab} onSelect={setActiveTab} /></main> }
function ProgressPage({ xp, activeTab, setActiveTab }: { xp: number; activeTab: string; setActiveTab: (tab: string) => void }) { return <main className="app-shell"><section className="dashboard"><p className="eyebrow">YOUR PROGRESS</p><h1>Progress</h1><div className="stats"><div><strong>{xp}</strong><small>total XP</small></div><div><strong>3</strong><small>levels done</small></div><div><strong>29%</strong><small>mastery</small></div></div><SectionTitle title="By learning path" />{paths.map(path => <section key={path.title}><p>{path.title} · {path.progress}%</p><Progress value={path.progress} /></section>)}</section><BottomNav active={activeTab} onSelect={setActiveTab} /></main> }
function ProfilePage({ xp, activeTab, setActiveTab }: { xp: number; activeTab: string; setActiveTab: (tab: string) => void }) { return <main className="app-shell"><section className="dashboard"><p className="eyebrow">PROFILE</p><h1>Melika</h1><SectionTitle title={`${xp} XP · Level 2`} /><section className="topic"><i>♨</i><div><h3>3 day streak</h3><p>Keep going to make it four.</p></div></section><button className="primary-button" onClick={() => { localStorage.clear(); window.location.reload() }}>Reset local progress</button></section><BottomNav active={activeTab} onSelect={setActiveTab} /></main> }

function Progress({ value, dark = false }: { value: number; dark?: boolean }) { return <div className={`progress ${dark ? 'dark' : ''}`}><i style={{ width: `${value}%` }} /></div> }
function SectionTitle({ title, action, subtitle }: { title: string; action?: string; subtitle?: string }) { return <header className="section-title"><h2>{title}</h2>{action ? <button>{action}</button> : <span>{subtitle}</span>}</header> }
function BottomNav({ active, onSelect }: { active: string; onSelect: (tab: string) => void }) { return <nav className="bottom-nav">{[['⌂','Home'], ['▱','Learn'], ['◌','Daily'], ['◔','Progress'], ['☺','Profile']].map(([icon, tab]) => <button className={active === tab ? 'active' : ''} onClick={() => onSelect(tab)} key={tab}><i>{icon}</i>{tab}</button>)}</nav> }

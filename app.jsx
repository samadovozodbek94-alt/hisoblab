import Classroom from './classroom.jsx'
import {
  hasPractice,
  prepareLesson,
  validLesson,
  restoreProfile,
  moduleLessons,
  matches,
} from './custom.js'
import { checkNumber, morePractice, newExamples, payments, paymentTotal, practiceTask, rate } from './practice.js'
import { pilotLesson, useCellPicker } from './cellPicker.js'
import { practiceQuestion, quizOptions } from './quiz.js'
import { builtIn } from './extensions.js'
import {cloudCopy,cloudText,gradeTest,pack,resume,saveAttempt,addHistory,historyCSV} from './attempts.js'
import { selectQuestions } from './excelBasics.js'
import { trace } from './engine'
import { studio } from './studio'
import { zipSync, strToU8 } from 'fflate'
import { breakdown } from './guide'
import QRCode from 'qrcode'
import { lab, eng, rus, inspect } from './engine'
import { steps, ranges, version, demo } from './guide'
import { workbookTasks } from './workbookTasks.js'
import React, { useState as S, useEffect as E } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Home,
  PlaySquare,
  Layers,
  ClipboardCheck,
  FunctionSquare,
  BookOpen,
  ChartColumn,
  Settings,
  Calendar,
  Briefcase,
  Bookmark,
  Trophy,
  MessageCircle,
  Shield,
  Search,
  Menu,
  X,
  Play,
  ChevronRight,
  Download,
  Check,
  ArrowLeft,
  Clock,
  Upload,
  Lightbulb,
  Zap,
  Sun,
  Moon,
  TriangleAlert,
  FileSpreadsheet,
  Database,
  Table,
  PenLine,
  FileCheck,
  RefreshCw,
  WifiOff,
  Cloud,
  Flag,
  Trash2,
} from 'lucide-react'
import { lessons, modules } from './lessons'
import { download, sheet, assess, cells } from './excel'
const nav = [
  ['Bosh sahifa', Home],
  ['Kurslar', PlaySquare],
  ['Amaliyot', Layers],
  ['Imtihonlar', ClipboardCheck],
  ['Formulalar', FunctionSquare],
  ['Konspektlar', BookOpen],
  ['Statistika', ChartColumn],
  ['Sozlamalar', Settings],
  ['Kalendar', Calendar],
  ['Portfolio', Briefcase],
  ['Saqlanganlar', Bookmark],
  ['Yutuqlar', Trophy],
  ['Yordamchi', MessageCircle],
  ['Boshqaruv', Shield],
  ['Dars', BookOpen],
  ['Tekshiruv natijasi', FileCheck],
  ['Xatolar daftari', TriangleAlert],
  ['Suhbatga tayyorgarlik', Briefcase],
  ['Ustaxona', FileSpreadsheet],
]
let unreadable=''
const key = 'hisoblab-v1',
  load = () => {
    try {
      const raw=localStorage.getItem(key)
      if(!raw)return {}
      unreadable=raw
      const restored=restoreProfile(JSON.parse(raw))
      unreadable=''
      return restored
    } catch {
      return {}
    }
  },
  date = () => new Date().toLocaleDateString('sv-SE')
let db = {
  name: 'Mehmon',
  theme: 'auto',
  scores: {},
  notes: {},
  stars: [],
  days: {},
  edits: {},
  id: 1,
  projects: [],
  errors: [],
  history: [],
  ...load(),
}
const save = () => {
  if(unreadable)return
  try {
    localStorage.setItem(key, JSON.stringify(db))
    autosave()
  } catch {
    alert('Saqlash uchun joy yetmadi. Zaxira nusxasini oling.')
  }
}
let activity = Date.now()
for (let event of ['keydown', 'pointerdown', 'scroll'])
  window.addEventListener(event, () => (activity = Date.now()))
setInterval(() => {
  if (!document.hidden && Date.now() - activity < 180000) {
    db.days[date()] = (db.days[date()] || 0) + 1
    save()
  }
}, 60000)
const fmt = (n) => Number(n).toLocaleString('ru-RU'),
  avg = (a) => Math.round(a.reduce((x, y) => x + y, 0) / (a.length || 1))
function lookup(i, local = true) {
  const value = { ...lessons[i - 1], ...catalog['lesson:' + i], ...(local ? db.edits[i] : {}), id: i }
  return validLesson(value) ? value : null
}
const get = (i) => lookup(i) || lessons[0]
const all = () =>
  [
    ...new Set([
      ...lessons.map((l) => l.id),
      ...Object.keys(db.edits).map(Number),
      ...Object.keys(catalog)
        .filter((k) => k.startsWith('lesson:'))
        .map((k) => +k.split(':')[1]),
    ]),
  ]
    .sort((a, b) => a - b)
    .map((id) => lookup(id))
    .filter(Boolean)
const english = eng
const unavailable =
  'Oxirgi dars hozir mavjud emas. Konspekt va natijalaringiz saqlandi. Boshqa darsni tanlang.'
const noMatch = <p role="status">Mos dars topilmadi. Mavzu yoki formula nomini tekshiring.</p>
function filePicker(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    e.currentTarget.querySelector('input').click()
  }
}
function PracticeFields({ item, set }) {
  if (item.id <= 180) return null
  return (
    <details>
      <summary>Mustaqil mashq qo‘shish (ixtiyoriy)</summary>
      <p>
        Maydonlarni bo‘sh qoldirsangiz, o‘quvchi savolga son bilan javob beradi. Excel mashqi uchun quyidagi
        uch maydonni to‘ldiring.
      </p>
      <label>
        Mashq savoli
        <input
          value={item.practiceQuestion || ''}
          onChange={(e) => set({ ...item, practiceQuestion: e.target.value })}
          placeholder="Jami xarid qancha?"
        />
      </label>
      <label>
        Jadval (ustunlarni | bilan ajrating)
        <textarea
          value={item.practiceRows || ''}
          onChange={(e) => set({ ...item, practiceRows: e.target.value })}
          placeholder={'Soni | Narxi\n3 | 25\n5 | 10'}
        />
      </label>
      <label>
        Nazorat formulasi
        <input
          value={item.practiceFormula || ''}
          onChange={(e) => set({ ...item, practiceFormula: e.target.value })}
          placeholder="=SUMPRODUCT(A2:A3,B2:B3)"
        />
      </label>
    </details>
  )
}
function Tile({ m = 0 }) {
  let I = m === 8 || m === 12 ? Database : m === 10 ? ChartColumn : m === 1 ? FunctionSquare : FileSpreadsheet
  return (
    <i
      style={{
        background: ['#0c9958', '#7651da', '#1676da', '#ca8900'][
          m === 10 ? 3 : m === 8 ? 2 : m === 12 ? 1 : m % 4
        ],
      }}
    >
      <I />
    </i>
  )
}
function App({ initialPage = 0, initialStep = 0 }) {
  const [syncWarning,showWarning]=S('')
  E(()=>{
    const update=()=>showWarning(cloudError)
    update()
    window.addEventListener('hlstatus',update)
    return ()=>window.removeEventListener('hlstatus',update)
  },[])
  const [notice, notify] = S(''),
    [ready, readySet] = S(!online)
  E(() => {
    let active = true
    function reconcile(first = true) {
      if (!active) return
      if (!lookup(db.id)) {
        db.id = 1
        db.step = 0
        setSim(1)
        U(0)
        P(1)
        notify(unavailable)
        save()
      } else if (first) {
        U(get(db.id).m)
      }
      readySet(true)
      R((v) => v + 1)
    }
    if (online)
      api('catalog')
        .then((o) => {
          if (active) {
            catalog = o
            reconcile()
            autosave()
          }
        })
        .catch(() => {
          if (active) {
            readySet(true)
            notify('Umumiy darslarni yuklab bo‘lmadi. Asosiy darslar mavjud.')
          }
        })
    else reconcile()
    const update = async () => {
      if (!online || document.hidden) return
      try {
        const next = await api('catalog')
        if (active && JSON.stringify(next) !== JSON.stringify(catalog)) {
          catalog = next
          setSim((prev) => (lookup(prev) ? prev : 1))
          reconcile(false)
        }
      } catch {}
    }
    window.addEventListener('focus', update)
    return () => {
      active = false
      window.removeEventListener('focus', update)
    }
  }, [])
  const [simID, setSim] = S(db.id),
    [p, P] = S(initialPage),
    [rev, R] = S(0),
    [menu, M] = S(false),
    [term, T] = S(''),
    [mod, U] = S(get(db.id).m ?? 0),
    [step, F] = S(initialStep),
    [report, G] = S(null),
    [quiz, Q] = S(null),
    [show, H] = S(false),
    [query, W] = S(''),
    [editor, J] = S(null)
  const refresh = () => {
      save()
      R((v) => v + 1)
    },
    l = get(p === 2 ? simID : db.id),
    ls = all(),
    scores = ls.map((x) => db.scores[x.id]).filter(Number.isFinite),
    count = scores.filter((x) => x >= 80).length,
    xp = scores.reduce((a, b) => a + Math.floor(b / 5), 0),
    dark = db.theme === 'dark' || (db.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches)
  const go = (n) => {
    notify('')
    if (n === 2) setSim(db.id)
    P(n)
    M(false)
    T('')
    H(false)
    W('')
    J(null)
    Q(null)
    scrollTo(0, 0)
    refresh()
  }
  function open(i, s = 0) {
    const target = lookup(i)
    if (!target) {
      go(1)
      notify(unavailable)
      return
    }
    if (
      !db.free &&
      i > 1 &&
      !(db.scores[ls.filter((x) => x.id < i).at(-1)?.id] >= 80) &&
      !db.scores[i] &&
      !confirm('Oldingi darsdan 80 ball olinmagan. Bu darsni baribir ochasizmi?')
    )
      return
    db.id = i
    db.started = true
    db.step = s
    U(target.m)
    F(s)
    go(14)
  }
  function setStep(n) {
    Q(null)
    db.step = n
    F(n)
    H(false)
    save()
  }
  function record(n, info) {
    db.scores[l.id] = Math.max(n, db.scores[l.id] || 0)
    addHistory(db,{id:l.id,n,date:date(),info,kind:'practice',scope:'practice|'+l.id,topic:l.title})
    if (n < 100) db.errors = [l.id, ...db.errors.filter((x) => x !== l.id)]
    else db.errors = db.errors.filter((x) => x !== l.id)
    refresh()
  }
  const star = (a) => (
    <button
      className="bare"
      aria-label={(db.stars.includes(a.id) ? 'Saqlanganlardan olish · ' : 'Saqlash · ') + a.title}
      title="Saqlash"
      onClick={() => {
        db.stars = db.stars.includes(a.id) ? db.stars.filter((i) => i !== a.id) : [a.id, ...db.stars]
        refresh()
      }}
    >
      <Bookmark fill={db.stars.includes(a.id) ? '#00bf79' : 'none'} />
    </button>
  )
  const row = (a) => (
    <div className="row" key={a.id}>
      <button className="line" onClick={() => open(a.id)}>
        <b className="num">{a.id}</b>
        {db.scores[a.id] >= 80 ? <Check color="#0aaa72" /> : <Play size={16} />} {a.title}
        <small>{db.scores[a.id] != null ? db.scores[a.id] + '/100' : ''}</small>
        <ChevronRight />
      </button>
      {star(a)}
    </div>
  )
  const course = (m, i) => (
    <button
      key={i}
      className={'line ' + (p === 1 && mod === i ? 'active' : '')}
      onClick={() => {
        U(i)
        go(1)
      }}
    >
      <Tile m={i} />
      {m}
      <ChevronRight />
    </button>
  )
  const next = () => (ls.some((x) => x.id > l.id) ? open(ls.find((x) => x.id > l.id).id) : go(9))
  const hero = (
    <section className="hero">
      <div>
        <b>{l.m === 0 ? 'Professional Excel' : modules[l.m]}</b>
        <h1>
          {l.id === 1 && l.title === lessons[0].title ? 'Nisbiy, mutlaq va aralash havolalar' : l.title}
        </h1>
        <p>
          {l.id}-dars　•　{l.id === 1 ? 70 : l.m === 14 ? 90 : 30} daqiqa
        </p>
        <button disabled={!ready && !lookup(db.id)} onClick={() => open(db.id, db.step || 0)}>
          <Play fill="white" size={20} />
          {db.started ? 'Davom etish' : 'Darsni boshlash'}
        </button>
      </div>
      <img src={HERO} alt="" />
    </section>
  )
  const graph = (
    <section>
      <h2>Haftalik faollik</h2>
      <small>Faol vaqt, daqiqa</small>
      <div className="bars">
        {Array.from({ length: 7 }, (_, i) => {
          let d = new Date()
          d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + i)
          let n = db.days[d.toLocaleDateString('sv-SE')] || 0
          return (
            <div key={i}>
              <small>{n}</small>
              <div>
                <b style={{ height: (n / Math.max(15, ...Object.values(db.days))) * 100 + '%' }} />
              </div>
              {'Du Se Cho Pa Ju Sha Ya'.split(' ')[i]}
            </div>
          )
        })}
      </div>
    </section>
  )
  const dl = () => download(l.id === 1 ? 'Excel_01_Havolalar.xlsx' : 'HisobLab_' + l.id + '.xlsx', sheet(l))
  async function upload(e) {
    try {
      let file = e.target.files[0]
      e.target.value = ''
      if (!file) return
      let map = cells(await file.arrayBuffer()),
        r = assess(l, map)
      db.id = l.id
      db.started = true
      db.step = 2
      U(l.m)
      r.name = file.name
      G(r)
      record(r.score, r.solved == null ? 'Excel' : 'Excel · ' + r.solved + '/5')
      go(15)
    } catch (err) {
      alert('Faylni tekshirib bo‘lmadi. ' + err.message)
    }
  }
  const uploadBtn = (
    <label className="btn" role="button" tabIndex={0} onKeyDown={filePicker}>
      <Upload /> Excel faylini yuklash
      <input hidden type="file" accept=".xlsx" onChange={upload} />
    </label>
  )
  const explain = (a) => (
    <>
      <p>{a.tip}</p>
      <pre>{a.formula}</pre>
      {a.formula.startsWith('=') && english(a.formula) !== a.formula && <pre>EN　{english(a.formula)}</pre>}
      <div className="mint">Natija　{fmt(a.n)}</div>
    </>
  )
  const lessonPlan=p===14 && step===3 && !quiz ? selectQuestions('Dars testi',builtIn(l.id)?[l]:ls.filter(x=>x.id<=l.id).slice(-5),catalog):[]
  const finalPlan=p===3&&!quiz?selectQuestions('Yakuniy imtihon',[],catalog):[]
  function test(end, num, title, plan) {
    const final = title === 'Yakuniy imtihon'
    if (
      final &&
      db.examState &&
      db.examState.i > 0 &&
      !confirm('Yangi urinish avvalgi javoblarni o‘chiradi. Yangidan boshlaysizmi?')
    )
      return
    const base = plan || selectQuestions(title, ls.slice(Math.max(0, end - num), end), catalog)
    const items = base.map(a => ({ ...a, options: quizOptions(a, final) }))
    if (title==='Dars testi') scrollTo(0, 0)
    else go(3)
    Q({ title, items, i: 0, answers: [] })
  }
  const stat = (
    <div className="cols three">
      {[
        [count + ' / ' + ls.length, 'Tugallangan darslar'],
        [avg(scores), 'O‘rtacha ball'],
        [Object.values(db.days).reduce((a, b) => a + b, 0) + ' daq', 'O‘qish vaqti'],
      ].map(([n, label]) => (
        <section key={label}>
          <h2>{n}</h2>
          {label}
        </section>
      ))}
    </div>
  )
  let body
  if (p === 0)
    body = (
      <>
        {catalog.announcement && <p className="mint">{catalog.announcement}</p>}
        <h1>Salom, {db.name.split(' ')[0]}! 👋</h1>
        {hero}
        <div className="cols">
          <section>
            <h2>O‘quv rejasi</h2>
            {[0, 8, 10].map((i) => course(i === 0 ? 'Excel asoslari' : modules[i], i))}
            <button className="bare" onClick={() => go(1)}>
              Barcha {modules.length} modul <ChevronRight />
            </button>
          </section>
          {graph}
        </div>
        <div className="wrap">
          <button className="alt" onClick={() => test(5, 5, 'Darajani aniqlash')}>
            Ixtiyoriy kirish testi
          </button>
          <button className="alt" onClick={() => go(7)}>
            Profil va oflayn nusxa
          </button>
        </div>
      </>
    )
  if (p === 1)
    body = (
      <>
        <p>
          {modules.length} modul　•　{ls.length} dars　•　{count} ta yakunlangan
        </p>
        <div className="cols">
          <section>
            <h2>Modullar</h2>
            {modules.map(course)}
          </section>
          <section>
            <h2>{modules[mod]}</h2>
            <button className="alt" onClick={() => exportModule(mod)}>
              <Download />
              Modul · ZIP · {moduleLessons(ls, mod).filter(x=>builtIn(x.id)).length * 5} ta mashq
            </button>
            {ls.filter((a) => a.m === mod).map(row)}
            <button onClick={() => go(3)}>Imtihonlarga o‘tish</button>
          </section>
        </div>
      </>
    )
  if (p === 14) {
    body = (
      <>
        <div className="wrap">
          <button className="alt" onClick={() => go(1)}>
            <ArrowLeft /> Kurslar
          </button>
          {l.id}-dars · {modules[l.m]}
          {star(l)}
        </div>
        <h1>{l.title}</h1>
        <div className="tabs">
          {['Nazariya', 'Namuna', 'Mashq', 'Test'].map((t, i) => (
            <button key={i} className={step === i ? '' : 'bare'} onClick={() => setStep(i)}>
              {t}
            </button>
          ))}
        </div>
        <div className="cols wide">
          <section key={step}>
            {l.id !== 1 && step < 2 && <Learn l={l} step={step} />}
            {l.id === 1 && step === 0 && (
              <>
                <h2>{l.id === 1 ? 'Mutlaq havola' : l.title}</h2>
                <p>{l.tip}</p>
                {l.id === 1 ? (
                  <>
                    <p>
                      Kurs o‘zgarsa, barcha to‘lovlar avtomatik yangilanishi kerak. Bitta kursni oltita
                      qatorga qanday bog‘laymiz?
                    </p>
                    <pre>=B5*$B$2</pre>
                    <p>
                      <b>B5</b> — dollar miqdori. Formulani pastga tortganda B6 bo‘ladi.
                    </p>
                    <p>
                      <b>$B$2</b> — kurs. Pastga yoki o‘ngga nusxalansa ham o‘zgarmaydi.
                    </p>
                    <div className="mint">8 USD × 12 500 = 100 000 so‘m</div>
                    <p className="gold">F4　B2 → $B$2 → B$2 → $B2 → B2</p>
                  </>
                ) : (
                  <>
                    <h3>Amaliy vaziyat</h3>
                    <p>{l.q}</p>
                    <h3>Ishlash usuli</h3>
                    <pre>{l.formula}</pre>
                    <p>
                      {l.m === 13
                        ? 'Stavka va shartlar faqat mashq uchun.'
                        : l.m >= 8 && l.m <= 12
                          ? 'Amalni tegishli dasturda bajaring. Natijani saytga kiriting.'
                          : 'Berilgan qiymatlarni kiriting. Natijangizni namuna bilan solishtiring.'}
                    </p>
                  </>
                )}
              </>
            )}
            {l.id === 1 && step === 1 && (
              <>
                <h2>Ishlangan misol</h2>
                <p>{l.q}</p>
                {explain(l)}
                {l.id === 1 && (
                  <>
                    <h3>Aralash havola</h3>
                    <pre>=$A16*B$15</pre>
                    <p>
                      O‘ngga ko‘chirsangiz B ustuni C ga o‘tadi. Pastga tortsangiz 16 qatori 17 ga o‘tadi. A
                      ustuni va 15-qator o‘z joyida qoladi.
                    </p>
                    <p>12 500 ni 13 000 ga almashtiring. 8 USD natijasi 104 000 bo‘lishi kerak.</p>
                  </>
                )}
              </>
            )}
            {step === 2 && !hasPractice(l) && <Question key={l.id} l={l} record={record} />}
            {step === 2 && hasPractice(l) && (
              <>
                {l.id === 1 ? <FirstCheck record={record} /> : <LessonLab key={l.id} l={l} record={record} />}
                <details className="practice-file">
                  <summary>Excel faylida qanday bajaraman?</summary>
                  <ol>
                    <li>«Dars fayli» bo‘limidan faylni yuklab oling. {builtIn(l.id) ? '«Mustaqil 1» varag‘idan boshlang.' : '«Mustaqil» varag‘ini oching.'}</li>
                    {l.id === 1 ? (
                      <>
                        <li>C5 da dollarni kursga ko‘paytiring. B2 katagini F4 bilan mahkamlang.</li>
                        <li>C5 formulasini C10 gacha ko‘chiring. C11 da oltita summani qo‘shing.</li>
                        <li>B2 dagi kursni 12 700 ga o‘zgartiring. C11 ham yangilanishi kerak.</li>
                        <li>B16 da A ustunini va 15-qatorni mahkamlang. Formulani D17 gacha o‘ngga va pastga ko‘chiring.</li>
                        <li>«Mustaqil 2» dan «Mustaqil 5» gacha har bir varaqdagi sariq H3 katagiga formula yozing.</li>
                      </>
                    ) : builtIn(l.id) ? (
                      <li>Beshta varaqning har birida savolni o‘qing va sariq H3 katagiga formula yozing. Asl jadvalni o‘zgartirmang.</li>
                    ) : (
                      <li>Asl jadvalni o‘zgartirmang. Sariq H3 katagiga javobni hisoblaydigan formulani yozing.</li>
                    )}
                    <li>Faylni saqlang. «Excel faylini yuklash» orqali tekshirtiring.</li>
                  </ol>
                  <small>{builtIn(l.id) ? 'Bitta faylni yuklang. Har bir to‘g‘ri mashq 20 ball, jami 100 ball.' : 'Sayt jadvalni, H3 formulasini va natijani tekshiradi.'}</small>
                </details>
                <div className="wrap">
                  <button onClick={() => go(2)}>Simulyator</button>
                  {uploadBtn}
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <h2>Bilimni tekshirish</h2>
                <p>{(builtIn(l.id)?'Shu mavzudan ':'So‘nggi mavzulardan ')+lessonPlan.length+' ta savol.'}</p>
                <button onClick={() => test(0,0,'Dars testi',lessonPlan)}>
                  Testni boshlash
                </button>
              </>
            )}
          </section>
          <section>
            <h2>Dars fayli</h2>
            {builtIn(l.id) && <p>1 ta Excel fayli · 5 ta mustaqil mashq · har biri 20 ball</p>}
            <ExtraFile key={l.id} l={l} />
            {hasPractice(l) ? (
              <>
                <FileSpreadsheet className="file" />
                <button className="alt full" onClick={dl}>
                  <Download /> Yuklab olish
                </button>
              </>
            ) : (
              <p>Bu dars uchun Excel andozasi berilmagan.</p>
            )}
            <button className="full" onClick={() => (step === 3 ? next() : setStep(step + 1))}>
              {step === 3 ? 'Keyingi dars' : 'Keyingi bosqich'}
              <ChevronRight />
            </button>
            <button className="bare" onClick={() => go(5)}>
              <PenLine />
              Konspekt yozish
            </button>
          </section>
        </div>
      </>
    )
  }
  if (p === 2)
    body = (
      <>
        <section>
          <h2>Excel simulyatori</h2>
          <select
            aria-label="Amaliyot darsi"
            value={l.id}
            onChange={(e) => {
              setSim(+e.target.value)
            }}
          >
            {ls.map((a) => (
              <option key={a.id} value={a.id}>
                {a.id}. {a.title}
              </option>
            ))}
          </select>
          {!hasPractice(l) ? (
            <Question key={l.id} l={l} />
          ) : l.id === 1 ? (
            <Sim key={1} l={l} />
          ) : (
            <LessonLab key={l.id} l={l} practice />
          )}
        </section>
        <section>
          <h2>
            {l.id}-dars · {l.title}
          </h2>
          <div className="wrap">
            {hasPractice(l) && (
              <>
                <button className="alt" onClick={dl}>
                  <Download /> {builtIn(l.id) ? 'Excel · 5 ta mashq' : 'Excel mashqi'}
                </button>
                {uploadBtn}
              </>
            )}
            <button className="bare" onClick={() => open(l.id, 2)}>
              Sonli javob
            </button>
          </div>
        </section>
      </>
    )
  if (p === 15 && report) {
    let r = report
    body = (
      <>
        <section className="wrap">
          <FileSpreadsheet />
          {r.name}
          <h2>{r.score}/100</h2>
          {r.solved != null && <b>{r.solved} / 5 ta mashq to‘g‘ri</b>}
          {r.legacy && <p>Bu avvalgi fayl bo‘yicha natija. Beshta mashqni bajarish uchun dars faylini qayta yuklab oling.</p>}
          {r.score >= 80 ? 'Darsdan o‘tdingiz!' : 'Qayta mashq qiling'}
        </section>
        <div className="cols">
          <section>
            {r.list.map((o) => (
              <div className="line" key={o.key}>
                <span>{o.key}{o.title && <small> · {o.title}</small>}</span>
                {o.ok ? <Check color="#00aa77" /> : <TriangleAlert color="orange" />}
                {o.ok ? (o.title ? '20 / 20' : 'To‘g‘ri') : 'Tekshiring'}
              </div>
            ))}
          </section>
          <section>
            {r.list.every((o) => o.ok) ? (
              <h2>Barcha tekshiruvlar muvaffaqiyatli</h2>
            ) : (
              r.list
                .filter((o) => !o.ok)
                .map((o) => (
                  <div className="gold" key={o.key}>
                    <b>
                      {o.key} · {o.actual}
                    </b>
                    <p>{o.reason}</p>
                    {show && <pre>{o.answer}</pre>}
                  </div>
                ))
            )}
            <button className="alt" onClick={() => H(!show)}>
              Yechimni {show ? 'yopish' : 'ko‘rsatish'}
            </button>
          </section>
        </div>
        <div className="wrap">
          {uploadBtn}
          <button onClick={() => go(2)}>Qo‘shimcha mashq</button>
          <button onClick={next}>Keyingi dars</button>
        </div>
      </>
    )
  }
  if (p === 3 || (p === 14 && quiz))
    body = quiz ? (
      <Exam
        q={quiz}
        set={Q}
        finish={(n, answers) => {
          if (quiz.title === 'Yakuniy imtihon') {
            delete db.examState
            db.finalAnswers = answers
            db.finalRefs=quiz.items.filter(x=>x.extra).map(x=>x.revision)
            if (online && keyNow()) api('exam', { answers,refs:db.finalRefs, rankingOnly: true }, { 'X-HL': keyNow() }).catch(e=>status(e.message,true))
          }
          saveAttempt(db,date(),quiz,answers,n)
          refresh()
        }}
      />
    ) : (
      <section>
        <h2>Bilimingizni sinang</h2>
        <p>O‘tish uchun kamida 80% to‘g‘ri javob kerak. Yakuniy imtihonda kamida {Math.ceil(finalPlan.length*4/5)} ta savolga to‘g‘ri javob bering.</p>
        {db.examState && (
          <button onClick={() => Q(resume(db.examState))}>
            Yakuniy imtihonni davom ettirish · {db.examState.i + 1}
          </button>
        )}
        <div className="wrap">
          <button onClick={() => test(5, 5, 'Darajani aniqlash')}>Kirish testi</button>
          <button onClick={() => test(0,0,'Yakuniy imtihon',finalPlan)}>Yakuniy imtihon · {finalPlan.length} ta savol</button>
        </div>
        {modules.map((m, i) => {
          let a = selectQuestions(m,moduleLessons(ls,i),catalog)
          return (
            <div className="row" key={i}>
              <button className="line" onClick={() => test(0, 0, m, a)}>
                <Tile m={i} />
                {m} · {a.length} ta savol
                <ChevronRight />
              </button>
            </div>
          )
        })}
        <h2>Har besh darslik sinov</h2>
        <div className="wrap">
          {Array.from({length:36},(_,i)=>{
            const plan=selectQuestions('Oraliq sinov',ls.slice(i*5,i*5+5),catalog)
            return <button className="alt" key={i} onClick={()=>test(0,0,'Oraliq sinov',plan)}>
              {5*i+1}–{5*i+5} · {plan.length} ta savol
            </button>
          })}
        </div>
      </section>
    )
  if (p === 12) body = <Tutor open={open} />
  const formulaResults = p === 4 ? ls.filter((a) => a.formula.startsWith('=') && matches(a, query)) : []
  if (p === 4)
    body = (
      <section>
        <input
          aria-label="Formulalarni qidirish"
          placeholder={p === 4 ? 'SUM, ВПР, IF…' : 'Mavzu yoki funksiya yozing…'}
          value={query}
          onChange={(e) => W(e.target.value)}
        />
        {p === 4 && <p>F4 · Havola turi　 Ctrl+T · Jadval　 Ctrl+Shift+L · Filtr　 Alt+= · Yig‘indi</p>}
        {p === 12 && <p>Oflayn qidiruv yordamchisi. Masalan, «qarz», «Power Query» yoki «F4» deb yozing.</p>}
        {!formulaResults.length && noMatch}
        {formulaResults.map((a) => (
          <details key={a.id}>
            <summary>
              {a.title} · {english(a.formula).split('(')[0].slice(0, 18)}
            </summary>
            <p>{a.q}</p>
            {explain(a)}
            <button onClick={() => open(a.id)}>Darsga o‘tish</button>
          </details>
        ))}
      </section>
    )
  if (p === 5)
    body = (
      <div className="cols">
        <section>
          <h2>{l.title}</h2>
          <textarea
            aria-label="Konspekt"
            placeholder="Darsga oid fikrlaringiz…"
            value={db.notes[l.id] || ''}
            onChange={(e) => {
              db.notes[l.id] = e.target.value
              refresh()
            }}
          />
          <small>Avtomatik saqlanadi</small>
          <button className="full" onClick={() => open(l.id)}>
            Darsga qaytish
          </button>
        </section>
        <section>
          <button className="alt" onClick={() => go(16)}>
            Xatolar daftari
          </button>
          {ls
            .filter((a) => db.notes[a.id])
            .map((a) => (
              <button
                key={a.id}
                className="line"
                onClick={() => {
                  db.id = a.id
                  db.step = 0
                  U(a.m)
                  refresh()
                }}
              >
                {a.title}
              </button>
            ))}
        </section>
      </div>
    )
  if (p === 6)
    body = (
      <>
        <div className="mint">
          {db.name} · {Math.floor(xp / 100) + 1}-daraja · {xp} XP
        </div>
        {stat}
        <div className="cols">
          {graph}
          <section>
            <h2>Ko‘nikmalar</h2>
            {modules.map((m, i) => {
              let a = ls.filter((x) => x.m === i),
                v = a.filter((x) => db.scores[x.id] >= 80).length
              return (
                <div key={i}>
                  {m} · {v}/{a.length}
                  <progress value={v} max={a.length} />
                </div>
              )
            })}
          </section>
        </div>
        <section>
          <h2>Natijalar tarixi</h2>
          <button className="alt" onClick={() => go(16)}>
            Xatolar daftari
          </button>
          {db.history.slice(0, 40).map((a, i) => (
            <p key={i}>
               {a.date} · {a.info} {a.id ? '· '+a.id+'-dars ' : ''}{a.topic && '· '+a.topic+' '}{a.attempt && '· '+a.attempt+'-urinish '}· {a.n}/100
              {a.wrong?.length>0 && <small> · Xato savollar — {a.wrong.join(', ')}</small>}
            </p>
          ))}
        </section>
      </>
    )
  if (p === 7) body = <Options refresh={refresh} go={go} />
  if (p === 8) body = <CalendarView open={open} />
  if (p === 9)
    body = (
      <>
        <Portfolio refresh={refresh} go={go} />
        <Certificate />
      </>
    )
  if (p === 10 || p === 16)
    body = (
      <section>
        {p===16 && db.quizMistakes?.map(g=><details key={g.scope}>
          <summary>{g.type} · {g.topic} · {g.missed.length} ta xato</summary>
          {g.missed.map(x=><div key={x.pos}>
            <Review item={x.item} answer={x.answer} index={x.pos-1} final={false}/>
            {lookup(x.id)&&<button className="bare" onClick={()=>open(x.id)}>{x.id}-darsni takrorlash</button>}
          </div>)}
        </details>)}
        {(p === 10 ? db.stars : db.errors).some((i) => lookup(i)) ? (
          (p === 10 ? db.stars : db.errors).filter((i) => lookup(i)).map((i) => row(get(i)))
        ) : (
          (p===10||!db.quizMistakes?.length)&&<p>{p === 10 ? 'Dars yonidagi xatcho‘pni bosib saqlang.' : 'Hozircha xatolar yo‘q.'}</p>
        )}
        <button onClick={() => go(1)}>Kurslar</button>
      </section>
    )
  if (p === 11)
    body = (
      <>
        <Leaders />
        <section>
          <Trophy className="file" />
          <h2>
            {xp} XP · {Math.floor(xp / 100) + 1}-daraja
          </h2>
          {[
            [1, 'Birinchi dars'],
            [5, 'Amaliyotchi'],
            [45, 'Excel ustasi'],
            [90, 'Yarim yo‘l'],
            [180, 'Kurs bitiruvchisi'],
          ].map(([i, s]) => (
            <div key={i} className="line">
              {count >= i ? <Check /> : <Flag />}
              {s} · {i} dars
            </div>
          ))}
          <button onClick={() => go(6)}>Statistika</button>
        </section>
      </>
    )
  if (p === 13)
    body = (
      <>
        <Admin refresh={refresh} />
        <section>
          <p>O‘z qurilmangizdagi darslarni tahrirlang. O‘zgarishlar boshqa o‘quvchilarga tarqalmaydi.</p>
          {editor ? (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                try {
                  db.edits[editor.id] = prepareLesson(editor)
                  J(null)
                  refresh()
                } catch (err) {
                  alert(err.message)
                }
              }}
            >
              {['title', 'q', 'formula', 'tip', 'n'].map((k, i) => (
                <label key={k}>
                  {['Sarlavha', 'Savol', 'Yechish usuli', 'Izoh', 'Javob'][i]}
                  <input
                    type={i === 4 ? 'number' : 'text'}
                    step="any"
                    required
                    value={editor[k]}
                    onChange={(e) => J({ ...editor, [k]: e.target.value })}
                  />
                </label>
              ))}
              <PracticeFields item={editor} set={J} />
              <button>Saqlash</button>{' '}
              <button type="button" className="alt" onClick={() => J(null)}>
                Bekor qilish
              </button>
            </form>
          ) : (
            <>
              <button
                onClick={() =>
                  J({ id: ls.at(-1).id + 1, m: mod, title: '', q: '', formula: '', tip: '', n: '' })
                }
              >
                + Yangi dars · {modules[mod]}
              </button>
              <select aria-label="Mahalliy dars moduli" value={mod} onChange={(e) => U(+e.target.value)}>
                {modules.map((m, i) => (
                  <option key={i} value={i}>
                    {m}
                  </option>
                ))}
              </select>
              {ls
                .filter((a) => a.m === mod)
                .map((a) => (
                  <button className="line" key={a.id} onClick={() => J(a)}>
                    {a.title}
                    <PenLine />
                  </button>
                ))}
            </>
          )}
        </section>
      </>
    )
  if (p === 17)
    body = (
      <section>
        {[
          [
            'Pivot jadval nima?',
            'Manba satrlarini guruhlab, yig‘indi, son va o‘rtachani tahlil qiluvchi jamlama jadval.',
          ],
          ['Nega ВПР oxirida 0 ishlatiladi?', 'Kod bo‘yicha aniq moslik talab qilinadi.'],
          [
            'Qachon Merge ishlatiladi?',
            'Kalit orqali boshqa jadvaldan ustun olish uchun. Append esa satrlarni birlashtiradi.',
          ],
          [
            'Bank bilan 1C qanday solishtiriladi?',
            'Sana, hujjat va kontragent kalitlarini tekshirib, farqli va mos kelmagan yozuvlarni ajrataman.',
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    )
  if (p === 18) body = <Classroom db={db} open={open} date={date} />
  const hits = term ? ls.filter((a) => matches(a, term)).slice(0, 8) : []
  const link = (i) => {
    let [name, I] = nav[i]
    return (
      <button
        key={i}
        className={p === i || (i === 1 && p === 14) || (i === 2 && p === 15) ? 'on' : ''}
        onClick={() => go(i)}
      >
        <I />
        {name}
      </button>
    )
  }
  return (
    <div className={dark ? 'dark layout' : 'layout'}>
      <aside className={menu ? 'visible' : ''}>
        <strong>
          <svg width="40" height="44" viewBox="0 0 40 44">
            <path fill="#00bd72" d="M1 9L15 2V36L1 43ZM25 9L39 2V36L25 43Z" />
            <path fill="#5beaa7" d="M1 23L39 5V17L1 35Z" />
          </svg>
          HisobLab
          <button aria-label="Menyuni yopish" onClick={() => M(false)}>
            <X />
          </button>
        </strong>
        {[0, 1, 2, 18, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(link)}
      </aside>
      {menu && <div className="shade" onClick={() => M(false)} />}
      <main>
        <header>
          <button aria-label="Menyuni ochish" className="bare burger" onClick={() => M(true)}>
            <Menu />
          </button>
          <div className="search">
            <Search />
            <input
              aria-label="Darslarni qidirish"
              placeholder="Darslarni qidirish"
              value={term}
              onChange={(e) => T(e.target.value)}
            />
            {term && (
              <section>
                {hits.length ? hits.map(row) : noMatch}
                <button className="bare" onClick={() => T('')}>
                  Yopish
                </button>
              </section>
            )}
          </div>
          <button className="gold" onClick={() => go(11)}>
            <Zap fill="orange" color="orange" />
            {xp} XP
          </button>
          <button
            aria-label={dark ? 'Yorug‘ rejim' : 'Tungi rejim'}
            className="bare"
            onClick={() => {
              db.theme = dark ? 'light' : 'dark'
              refresh()
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <button aria-label="Shaxsiy profil" className="avatar" onClick={() => go(7)}>
            {db.name.slice(0, 2).toUpperCase()}
          </button>
        </header>
        <article>
          {unreadable && <section role="alert" className="gold">
            Eski profilni ochib bo‘lmadi. Asl nusxa o‘zgarmadi. Yangi natijalar vaqtincha saqlanmaydi.
            <div className="wrap">
              <button onClick={()=>download('HisobLab_tiklash.json',unreadable,'application/json')}>Asl nusxani olish</button>
              <button className="alt" onClick={()=>go(7)}>JSON import</button>
              <button className="bare" onClick={()=>{
                if(!confirm('Asl nusxani alohida saqladingizmi? Eski profil joriy profil bilan almashtiriladi.'))return
                localStorage.setItem('hl-auto','0')
                unreadable=''
                refresh()
              }}>Joriy profilni saqlash</button>
            </div>
          </section>}
          {syncWarning && p!==7 && <p role="alert" className="gold">Bulutga saqlashda xato. {syncWarning} <button className="bare" onClick={()=>go(7)}>Sozlamalar</button></p>}
          {notice && (
            <p role="status" className="gold">
              {notice}
            </p>
          )}
          {p !== 0 && p !== 14 && <h1>{nav[p][0]}</h1>}
          {body}
        </article>
      </main>
      <footer>{[0, 1, 2, 6, 7].map(link)}</footer>
    </div>
  )
}
function Question({ l, record }) {
  const [answer, set] = S(''),
    [msg, M] = S('')
  return (
    <>
      <h2>Mustaqil savol</h2>
      <p>{l.q}</p>
      <p>{record ? 'To‘g‘ri sonli javob dars uchun 100 ball beradi.' : 'Bu sinov natijaga yozilmaydi.'}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!answer.trim()) return
          const ok = Math.abs(Number(answer.replace(/\s/g, '').replace(',', '.')) - l.n) < 1e-6
          M(ok ? 'To‘g‘ri!' : 'Hisobni yana tekshiring.')
          record?.(ok ? 100 : 0, 'Sonli javob')
        }}
      >
        <input
          required
          aria-label="Sonli javob"
          value={answer}
          onChange={(e) => {
            set(e.target.value)
            M('')
          }}
        />
        <button>Tekshirish</button>
      </form>
      <p role="status">{msg}</p>
    </>
  )
}
function PickHelp({ picker }) {
  return (
    <small className="pick-help">
      <b>ƒx</b> «=» yozing. Katakni bosing yoki oraliqni belgilash uchun torting.
      {picker.preview && <strong>{picker.preview}</strong>}
    </small>
  )
}
const firstTask = {
  grid: { B2: rate, ...Object.fromEntries(payments.map((v, i) => ['B' + (i + 5), v])) },
  n: paymentTotal,
  fx: 'SUM(B5:B10)*B2',
}
function FirstCheck({ record }) {
  const [msg, B] = S(''),
    [show, H] = S(false),
    [hint, Y] = S(false),
    [answer, setAnswer] = S('')
  const picker = useCellPicker(true, answer, v => { setAnswer(v); B('') })
  return (
    <>
      <h2>Mustaqil topshiriq</h2>
      <p className="mint">Bir dollar {fmt(rate)} so‘m. Oltita to‘lov birgalikda necha so‘m bo‘ladi?</p>
      <div className="quiz-values payment-grid" data-ref-grid="">
        <div className="payment-rate">
          <small>Kurs (so‘m)</small>
          <span {...picker.cell('B2')}><small>B2</small> {fmt(rate)}</span>
        </div>
        <small>To‘lovlar (dollar)</small>
        <ol>{payments.map((v, i) => {
          const address = 'B' + (i + 5)
          return <li key={address} {...picker.cell(address)}><small>{address}</small>{v}</li>
        })}</ol>
      </div>
      <PickHelp picker={picker} />
      <form
        className="practice-form"
        onSubmit={(e) => {
          e.preventDefault()
          const value = e.target.elements.sum.value
          if (!value.trim()) return
          const formula = value.trim().startsWith('=')
          const error = formula ? inspect(firstTask, value.trim()) : ''
          const ok = formula ? !error : checkNumber(value, paymentTotal)
          B(ok ? 'To‘g‘ri! ' + fmt(paymentTotal) + ' so‘m.' : error || 'Oltita to‘lovni ham qo‘shdingizmi? Yangi kurs 12 700 so‘m.')
          record(ok ? 100 : 0, formula ? 'Formula' : 'Sonli javob')
        }}
      >
        <label>
          Javobingiz (so‘m)
          <input required name="sum" aria-label="Jami summa" placeholder="Jami summa yoki formula" {...picker.field} />
        </label>
        <div className="wrap">
          <button>Tekshirish</button>
          <button type="button" className="alt" aria-expanded={hint} onClick={() => Y(!hint)}>Ishora</button>
        </div>
      </form>
      {hint && <p>Avval dollarlarni qo‘shing. Keyin jami dollarni yangi kursga ko‘paytiring.</p>}
      {msg && <div role="status" className="mint">{msg}</div>}
      <small>To‘g‘ri javob uchun 100 ball olasiz.</small>
      <div>
        <button className="bare" aria-expanded={show} onClick={() => H(!show)}>
          Yechimni {show ? 'yopish' : 'ko‘rsatish'}
        </button>
      </div>
      {show && (
        <>
          <ol>
            <li>{payments.join(' + ')} = 300 dollar.</li>
            <li>300 × {fmt(rate)} = {fmt(paymentTotal)} so‘m.</li>
          </ol>
          <details>
            <summary>Excel formulalari</summary>
            <p>Saytda to‘lovlarni jamlab, kursga ko‘paytiring.</p>
            <pre>=SUM(B5:B10)*B2</pre>
            <p>C5 da birinchi to‘lovni so‘mga aylantiring. Kurs o‘zgarmasligi uchun $B$2 ni ishlating.</p>
            <pre>=B5*$B$2</pre>
            <p>Formulani C10 gacha ko‘chiring. C11 da jamlang.</p>
            <pre>=SUM(C5:C10)</pre>
            <p>B16 da quyidagi formulani yozing. Uni D17 gacha ko‘chiring.</p>
            <pre>=$A16*B$15</pre>
          </details>
        </>
      )}
    </>
  )
}
function Sim({ l }) {
  let [n, N] = S(8),
    [k, K] = S(12500),
    [f, F] = S(''),
    [msg, M] = S(''),
    [ok, O] = S(false)
  const picker = useCellPicker(true, f, v => { F(v); O(false); M('') })
  function check() {
    let v = f.replace(/\s/g, '').toUpperCase(),
      yes = ['=B5*$B$2', '=$B$2*B5'].includes(v)
    O(yes)
    M(
      yes
        ? 'To‘g‘ri! B5 o‘zgaradi, kurs esa doim B2 dan olinadi.'
        : v === '=B5*B2'
          ? 'B2 pastga siljib ketadi. Kursni F4 bilan mahkamlang.'
          : 'B5 ni mutlaq kurs havolasiga ko‘paytiring. Formula = bilan boshlanadi.',
    )
  }
  return (
    <>
      <p className="mint">B5 da dollar miqdori, B2 da kurs berilgan. C5 uchun dollarni so‘mga aylantiradigan formula yozing. Kurs katagini mahkamlang.</p>
      <div className="wrap">
        <b>C5　ƒx</b>
        <input
          aria-label="C5 formulasi"
          style={{ flex: 1 }}
          placeholder="=…"
          {...picker.field}
          onKeyDown={e => {
            picker.field.onKeyDown(e)
            if (e.key === 'Enter') check()
          }}
        />
      </div>
      <PickHelp picker={picker} />
      <table data-ref-grid="">
        <tbody>
          {[
            ['', 'A', 'B', 'C', 'D'],
            [1],
            [
              2,
              'Kurs',
              <input aria-label="B2 kurs" readOnly={picker.pickingNumbers} type="number" value={k} onChange={(e) => K(e.target.value)} />,
            ],
            [3],
            [4, 'Hujjat', 'USD', 'So‘m'],
            [
              5,
              '0015',
              <input aria-label="B5 dollar" readOnly={picker.pickingNumbers} type="number" value={n} onChange={(e) => N(e.target.value)} />,
              ok ? fmt(k * n) : f,
            ],
            [6],
            [7],
          ].map((a, i) => (
            <tr key={i}>
              {[0, 1, 2, 3, 4].map((j) => (
                <td
                  key={j}
                  {...picker.cell(j === 2 && (i === 2 || i === 5) ? 'B' + i : null, true)}
                  onClick={() => {
                    if (i === 5 && j === 3) picker.input.current?.focus()
                  }}
                >
                  {a[j]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="wrap">
        <button
          className="alt"
          onClick={() => {
            picker.reset()
            N(2 + Math.floor(Math.random() * 75))
            F('')
            O(false)
            M('')
          }}
        >
          <RefreshCw />
          Yangi misol
        </button>
        <button className="alt" onClick={() => M('«=» yozing, B5 ni bosing. Keyin «*» yozing, B2 ni tanlang va F4 ni bosing. Kurs manzili $B$2 bo‘ladi.')}>
          <Lightbulb />
          Ishora
        </button>
        <button onClick={check}>Tekshirish</button>
      </div>
      {msg && <p role="status" className="mint">{msg}</p>}
      <details>
        <summary>Yechimni ko‘rsatish</summary>
        <p>{fmt(n)} × {fmt(k)} = {fmt(n * k)} so‘m. B5 dagi dollar miqdorini B2 dagi kursga ko‘paytiramiz.</p>
        <pre>=B5*$B$2</pre>
        <p>Formulani pastga ko‘chirsangiz, B5 o‘rniga B6 keladi. $B$2 esa o‘zgarmaydi.</p>
      </details>
    </>
  )
}
function QuizData({ item }) {
  const { cols, rows, flags } = item
  if (!rows) return null
  function cell(value, col) {
    if (value == null) return <small>—</small>
    if (value === '') return <small>Bo‘sh</small>
    if (flags && col === 1)
      return <span className={value ? 'include' : 'skip'}>{value ? '1 · Qo‘shing' : '0 · O‘tkazing'}</span>
    if (typeof value === 'number')
      return ['Hisob raqami', 'Yil', 'Kod', 'ID', 'STIR'].includes(cols[col]) ? String(value) : fmt(value)
    return <span style={{ whiteSpace: 'pre-wrap' }}>{value.trim() === value ? value : '«' + value + '»'}</span>
  }
  if (item.basicSet && item.id > 10)
    return (
      <div style={{overflowX:'auto'}}>
        <table className="quiz-table" aria-label="Excel jadvali">
          <thead><tr><th>#</th>{cols.map((c,i)=><th key={i} scope="col">{'ABCD'[i]} · {c}</th>)}</tr></thead>
          <tbody>{rows.map((row,i)=><tr key={i}>
            <th scope="row">{i+2}</th>
            {row.map((v,j)=><td key={j}>{cell(v,j)}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    )
  if (cols.length === 1)
    return (
      <div className="quiz-values">
        <small>{cols[0]}</small>
        <ol>{rows.map(([v], i) => <li key={i}>{cell(v, 0)}</li>)}</ol>
      </div>
    )
  if (rows.length === 1)
    return (
      <dl className="quiz-facts">
        {cols.map((c, i) => <div key={i}><dt>{c}</dt><dd>{cell(rows[0][i], i)}</dd></div>)}
      </dl>
    )
  return (
    <table className="quiz-table" aria-label="Savol uchun ma’lumotlar">
      <thead>
        <tr>{cols.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={r}>{row.map((v, i) => <td key={i}>{cell(v, i)}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}
const quizNumber = (item, v) => typeof v === 'string' ? v : (item.rows && item.id === 39 && !item.lab ? String(v) : fmt(v)) + (item.unit || '')
function Review({ item, answer, index, final }) {
  const correct = answer === item.n
  const solution = item.solution || (final ? lab(item).work : item.tip)
  return (
    <details className="quiz-review">
      <summary>
        <span className={correct ? 'include' : 'retry'}>{correct ? '✓ To‘g‘ri' : '✗ Xato'}</span>
        {index + 1}. {item.title}
      </summary>
      <h3>{item.q}</h3>
      <QuizData item={item} />
      <p>
        Sizning javobingiz <b>{quizNumber(item, answer)}</b>
        {!correct && <> · To‘g‘ri javob <b className="include">{quizNumber(item, item.n)}</b></>}
      </p>
      {solution && <div className="mint">{solution}</div>}
      {item.formula && <details><summary>Formulani ko‘rish</summary><pre>{item.formula}</pre></details>}
    </details>
  )
}
function Exam({ q, set, finish }) {
  E(() => {
    if (q.title === 'Yakuniy imtihon') {
      if (q.items[q.i]) {
        db.examState = pack(q)
        save()
      } else {
        delete db.examState
        save()
      }
    }
  }, [q])
  let a = q.items[q.i],
    {score:n,correct,passed}=gradeTest(q.items,q.answers)
  return (
    <section>
      <h2>{q.title}</h2>
      <progress max={q.items.length} value={q.i} />
      {a ? (
        <>
          <div key={q.i} className="quiz-step">
            <small>{q.i + 1} / {q.items.length}{a.basicSet && a.basicSet !== 'entry' && ' · ' + a.title}</small>
            <h3 aria-live="polite">{a.q}</h3>
            <div className={a.rows ? 'quiz-pair' : ''}>
              {(a.rows || a.hint) && (
                <div>
                  <QuizData item={a} />
                  {a.hint && (
                    <details className="quiz-hint">
                      <summary>Ishora</summary>
                      <p>{a.hint}</p>
                    </details>
                  )}
                </div>
              )}
              <div className="quiz-answers">
                {a.options.map((v, i) => (
                  <button
                    key={i}
                    className="line"
                    onClick={() => {
                      const answers = [...q.answers, v]
                      if (q.i + 1 === q.items.length)
                        finish(
                          gradeTest(q.items,answers).score,
                          answers,
                        )
                      set({ ...q, i: q.i + 1, answers })
                      scrollTo(0, 0)
                    }}
                  >
                    <span>{'ABCD'[i]}</span> {quizNumber(a, v)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <h1>{n}/100</h1>
          <p>{correct} / {q.items.length} to‘g‘ri · {passed ? 'Sinovdan o‘tdingiz' : 'Mavzularni takrorlang'}</p>
          <button onClick={() => set(null)}>{q.items[0]?.basicSet === 'lesson' ? 'Darsga qaytish' : 'Imtihonlar'}</button>
          <h3>Javoblar va yechimlar</h3>
          {q.items.map((item, i) => (
            <Review key={i} index={i} item={item} answer={q.answers[i]} final={q.title === 'Yakuniy imtihon'} />
          ))}
        </>
      )}
    </section>
  )
}
function Options({ refresh, go }) {
  return (
    <section>
      <h2>Shaxsiy profil</h2>Ismingiz
      <input
        aria-label="Ismingiz"
        value={db.name}
        onChange={(e) => {
          db.name = e.target.value
          refresh()
        }}
      />
      Excel versiyasi
      <select
        aria-label="Excel versiyasi"
        value={db.ver || '2016'}
        onChange={(e) => {
          db.ver = e.target.value
          refresh()
        }}
      >
        {['2016', '2019', '2021', '365'].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
      Ko‘rinish
      <select
        aria-label="Ko‘rinish"
        value={db.theme}
        onChange={(e) => {
          db.theme = e.target.value
          refresh()
        }}
      >
        <option value="auto">Tizim</option>
        <option value="dark">Tungi</option>
        <option value="light">Yorug‘</option>
      </select>
      <label>
        <input
          type="checkbox"
          checked={!!db.free}
          onChange={() => {
            db.free = !db.free
            refresh()
          }}
        />{' '}
        80 ball cheklovisiz o‘tish
      </label>
      <h2>Oflayn va zaxira</h2>
      <p>Ma’lumotlar shu brauzerda saqlanadi. Boshqa qurilmaga o‘tishdan oldin JSON nusxa oling.</p>
      <div className="wrap">
        <button onClick={() => download('HisobLab.json', JSON.stringify(db), 'application/json')}>
          JSON eksport
        </button>
        <label className="btn alt" role="button" tabIndex={0} onKeyDown={filePicker}>
          JSON import
          <input
            hidden
            type="file"
            accept=".json"
            onChange={async (e) => {
              try {
                const file = e.target.files[0]
                e.target.value = ''
                if (!file) return
                const t = restoreProfile(JSON.parse((await file.text()).replace(/^\uFEFF/,'')))
                if (confirm('Mahalliy ma’lumotlar fayldagi nusxaga almashtirilsinmi?')) {
                  clearTimeout(timer)
                  localStorage.setItem('hl-auto', '0')
                  localStorage.setItem(key, JSON.stringify(t))
                  db = t
                  location.reload()
                }
              } catch (err) {
                alert(err instanceof SyntaxError?'JSON faylini o‘qib bo‘lmadi. Joriy profil saqlandi.':err.message)
              }
            }}
          />
        </label>
        <button
          className="alt"
          onClick={() =>
            download(
              'Natijalar.csv',
              historyCSV(db),
              'text/csv',
            )
          }
        >
          Excel · CSV
        </button>
        <button
          className="alt"
          onClick={() => {
            go(6)
            setTimeout(() => print(), 300)
          }}
        >
          PDF / Chop etish
        </button>
        {location.protocol !== 'file:' && (
          <button
            onClick={async () =>
              download('HisobLab.html', await (await fetch(location.pathname)).text(), 'text/html')
            }
          >
            <Download />
            Oflayn sayt
          </button>
        )}
      </div>
      <h2>Qurilmalar orasida</h2>
      <CloudPanel refresh={refresh} />
    </section>
  )
}
function CalendarView({ open }) {
  let [offset, A] = S(0),
    now = new Date(),
    start = new Date(now.getFullYear(), now.getMonth() + offset, 1),
    n = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate()
  return (
    <section>
      <div className="wrap">
        <button className="alt" aria-label="Oldingi oy" onClick={() => A(offset - 1)}>
          ←
        </button>
        <h2>{start.toLocaleDateString('uz-UZ', { month: 'long', year: 'numeric' })}</h2>
        <button className="alt" aria-label="Keyingi oy" onClick={() => A(offset + 1)}>
          →
        </button>
      </div>
      <div className="cal">
        {'Du Se Cho Pa Ju Sha Ya'.split(' ').map((x) => (
          <b key={x}>{x}</b>
        ))}
        {Array.from({ length: n }, (_, i) => {
          let d = new Date(start.getFullYear(), start.getMonth(), i + 1).toLocaleDateString('sv-SE')
          return (
            <span
              key={d}
              className={d === date() ? 'num' : db.days[d] ? 'mint' : ''}
              style={i ? {} : { gridColumnStart: ((start.getDay() + 6) % 7) + 1 }}
            >
              {i + 1}
              <small>{db.days[d] ? db.days[d] + ' daq' : ''}</small>
            </span>
          )
        })}
      </div>
      <button onClick={() => open(db.id, db.step || 0)}>Darsni davom ettirish</button>
    </section>
  )
}
function Portfolio({ refresh, go }) {
  const projects = all().filter((a) => a.m === 14)
  return (
    <section className="portfolio">
      <h2>Amaliy loyihalar</h2>
      <button onClick={() => go(17)}>Suhbatga tayyorgarlik</button>
      <p>Loyiha xulosasi va fayl manzilini yozib saqlang.</p>
      {projects.map((a, i) => (
        <details key={i}>
          <summary>{a.title}</summary>
          <p>{a.tip}</p>
          <textarea
            aria-label={a.title}
            value={db.projects[i] || ''}
            onChange={(e) => {
              db.projects[i] = e.target.value
              refresh()
            }}
          />
        </details>
      ))}
      <div className="printprojects">
        {projects.map(
          (a, i) =>
            db.projects[i]?.trim() && (
              <div key={a.id}>
                <h3>{a.title}</h3>
                <p>{db.projects[i]}</p>
              </div>
            ),
        )}
        {!db.projects.some((v) => v?.trim()) && <p>Hozircha loyiha xulosasi saqlanmagan.</p>}
      </div>
      <button className="alt" onClick={() => print()}>
        PDF / Chop etish
      </button>
    </section>
  )
}
const online = location.protocol.startsWith('http'),
  kname = 'hl-key',
  keyNow = () => localStorage.getItem(kname) || ''
let catalog = {},
  busy = false,
  cloudStatus = '',
  cloudError = '',
  last = localStorage.getItem('hl-base') || '',
  lastRev = Number(localStorage.getItem('hl-rev') || 0),
  timer
const status = (s,error=false) => {
  cloudError=error?s:''
  cloudStatus = s
  window.dispatchEvent(new Event('hlstatus'))
}
async function api(path, body, headers = {}) {
  if (!online) throw Error('Internetdagi HisobLab saytini oching.')
  let r = await fetch('/api/' + path, {
    method: body ? 'POST' : 'GET',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  let x = await r.json()
  if (!r.ok) throw Error(x.error || 'Ulanish xatosi')
  return x
}
function memo(rev, str) {
  last = str
  lastRev = rev
  localStorage.setItem('hl-rev', rev)
  localStorage.setItem('hl-base', str)
}
async function sync(mode = 'auto', code = keyNow()) {
  if (!online || busy || !code) return
  busy = true
  try {
    let headers = { 'X-HL': code },
      local = JSON.stringify(db)
    let remote = await api('data', null, headers)
    remote.data=cloudText(remote.data)
    if (mode === 'pull' || (mode === 'join' && remote.data) || (mode === 'auto' && remote.rev !== lastRev)) {
      if (!remote.data) throw Error('Bulutdagi nusxa topilmadi.')
      if (mode === 'auto' && local !== last && local !== remote.data)
        throw Error('Ikki nusxa ham o‘zgargan. JSON zaxira olib, keraklisini tanlang.')
      if (local !== remote.data) {
        if (
          mode !== 'auto' &&
          !confirm('Ushbu qurilmaga bulutdagi profil yuklansinmi? Mahalliy yozuvlar almashtiriladi.')
        )
          return
        if (JSON.stringify(db) !== local) throw Error('Mahalliy o‘zgarish bor, qayta urinib ko‘ring.')
        const restored=restoreProfile(JSON.parse(remote.data))
        localStorage.setItem(key, JSON.stringify(restored))
        db=restored
      }
      memo(remote.rev, remote.data)
      localStorage.setItem(kname, code)
      status('Bulutdan olindi')
      if (local !== remote.data) location.reload()
    } else if (local !== last || mode !== 'auto') {
      if (mode === 'push' && remote.data && !confirm('Joriy profil bilan bulutdagi nusxani almashtirasizmi?'))
        return
      if (mode === 'auto' && remote.rev !== lastRev) throw Error('Nusxalar farq qiladi.')
      let result = await api('data', cloudCopy(local), { ...headers, 'X-Revision': String(remote.rev) })
      memo(result.rev, local)
      localStorage.setItem(kname, code)
      status('Sinxronlandi')
    } else status('Sinxronlandi')
  } catch (e) {
    status(e.message,true)
  } finally {
    busy = false
  }
}
const autosave = () => {
  if (!unreadable && online && keyNow() && localStorage.getItem('hl-auto') === '1') {
    clearTimeout(timer)
    timer = setTimeout(() => sync(), 2200)
  }
}
setInterval(() => {
  if (!document.hidden) autosave()
}, 24000)
window.addEventListener('online', autosave)
function CloudPanel({ refresh }) {
  let [code, C] = S(keyNow()),
    [msg, M] = S(cloudStatus),
    [auto, A] = S(localStorage.getItem('hl-auto') === '1')
  E(() => {
    let handler = () => {
      M(cloudStatus)
      if (keyNow()) C(keyNow())
    }
    window.addEventListener('hlstatus', handler)
    return () => window.removeEventListener('hlstatus', handler)
  }, [])
  E(() => {
    if (!catalog.google || !online) return
    function draw() {
      window.google?.accounts.id.initialize({
        client_id: catalog.google,
        callback: async ({ credential }) => {
          try {
            let r = await api('google', { token: credential })
            C(r.k)
            await sync('join', r.k)
          } catch (e) {
            M(e.message)
          }
        },
      })
      window.google?.accounts.id.renderButton(document.querySelector('#google'), {
        theme: 'outline',
        size: 'large',
      })
    }
    if (window.google?.accounts) draw()
    else {
      let s = document.createElement('script')
      s.src = 'https://accounts.google.com/gsi/client'
      s.onload = draw
      document.head.appendChild(s)
    }
  }, [catalog.google])
  if (!online) return <p>Ushbu nusxa internetsiz ishlaydi. Profilni JSON bilan ko‘chiring.</p>
  return (
    <>
      <div id="google" />
      {!catalog.google && (
        <small>Mehmon rejimi · Google kirishi uchun administrator Client ID ulashi kerak.</small>
      )}
      <p>
        Ism, konspekt, mashq natijalari va mahalliy darslar bulutga saqlanadi. Kalitni sir saqlang. Ikkinchi
        qurilmada shu kalit bilan «Yuklash»ni tanlang.
      </p>
      <input
        aria-label="Bulut kaliti"
        type="password"
        autoComplete="off"
        placeholder="Birinchi saqlashda bo‘sh qoldiring"
        value={code}
        onChange={(e) => C(e.target.value.trim())}
      />
      <div className="wrap">
        <button onClick={() => sync('push', code || crypto.randomUUID() + crypto.randomUUID())}>
          Bulutga saqlash
        </button>
        <button disabled={!code} className="alt" onClick={() => sync('pull', code)}>
          Yuklash
        </button>
        {keyNow() && (
          <>
            <button
              className="alt"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(keyNow())
                  M('Ulangan kalit nusxalandi')
                } catch {
                  prompt('Kalit', keyNow())
                }
              }}
            >
              Kalitni nusxalash
            </button>
            <button
              className="alt"
              onClick={() => {
                if (confirm('Ulanishni uzasizmi? Mahalliy natijalar saqlanadi.')) {
                  localStorage.removeItem(kname)
                  memo(0, '')
                  C('')
                  status('Uzildi')
                }
              }}
            >
              Uzish
            </button>
          </>
        )}
      </div>
      <p className="mint">{msg || 'Kalit orqali yoki mehmon sifatida ishlang.'}</p>
      <p>
        <label>
          <input
            type="checkbox"
            checked={auto}
            onChange={() => {
              localStorage.setItem('hl-auto', auto ? '0' : '1')
              A(!auto)
              autosave()
            }}
          />{' '}
          Ulanganda avtomatik sinxronlash
        </label>
      </p>
      <label>
        <input
          type="checkbox"
          checked={!!db.publicRank}
          onChange={() => {
            db.publicRank = !db.publicRank
            refresh()
            if (keyNow()) sync('push')
          }}
        />{' '}
        Ismim va yakuniy imtihon balim ochiq reytingda ko‘rinsin
      </label>
    </>
  )
}
function Admin({ refresh }) {
  let [token, K] = S(''),
    [panel, B] = S(null),
    [msg, M] = S(''),
    [id, I] = S(1),
    [type, Y] = S('lesson'),
    [item, L] = S(lookup(1, false)),
    [info, D] = S(''),
    [client, C] = S('')
  const change = (n, t) => {
    I(n)
    Y(t)
    L(
      (t === 'lesson' ? lookup(n, false) : catalog['exam:' + n]) || {
        id: n,
        m: 14,
        title: '',
        q: '',
        n: '',
        tip: '',
        formula: '',
      },
    )
  }
  const run = async (data) => {
    try {
      const v = await api('admin', data, { 'X-Admin': token })
      B(v)
      M(data ? 'Saqlandi' : 'Administrator ulandi')
      catalog = await api('catalog')
      if (!data || data.id === type + ':' + id) change(type === 'lesson' && !lookup(id, false) ? 1 : id, type)
      if (!lookup(db.id)) {
        db.id = 1
        db.step = 0
        M(unavailable)
      }
      refresh()
    } catch (e) {
      M(e.message)
    }
  }
  const submitItem = () => {
    try {
      const v = { ...item, m: item.m ?? 14, id, n: item.n === '' ? '' : +item.n }
      if (!v.title.trim() || !v.q.trim() || !Number.isFinite(v.n))
        throw Error('Sarlavha, savol va javobni kiriting.')
      if(type==='exam'){
        v.scopes=(v.scopes||['lesson','module','checkpoint']).filter(x=>id<=180||x!=='checkpoint')
        if(!v.scopes.length)throw Error('Kamida bitta sinov turini tanlang.')
      }
      put(type + ':' + id, type === 'lesson' ? prepareLesson(v) : v)
    } catch (e) {
      M(e.message)
    }
  }
  const remove = (id) => confirm('Yozuv olib tashlansinmi?') && run({ action: 'delete', id })
  const put = (id, value) => run({ action: 'save', id, value })
  return (
    <section>
      <h2>Administrator</h2>
      {!panel ? (
        <>
          <p>Sayt egasi uchun. Mahalliy tahrir quyida ochiq.</p>
          <input
            aria-label="Boshqaruv kaliti"
            type="password"
            placeholder="Boshqaruv kaliti"
            value={token}
            onChange={(e) => K(e.target.value)}
          />
          <button onClick={() => run()}>Kirish</button>
        </>
      ) : (
        <>
          <button
            onClick={() => {
              B(null)
              K('')
              M('')
            }}
          >
            Chiqish
          </button>
          <h3>
            {panel.total} ta bulut profili · {all().length} dars
          </h3>
          <details>
            <summary>Profil va sertifikatlar</summary>
            {panel.people.map((u) => (
              <div className="wrap" key={u.id}>
                {u.nick} • {u.id.slice(0, 7)} • {u.points} ball
                <button className="alt" onClick={() => run({ action: 'lock', id: u.id, value: !u.locked })}>
                  {u.locked ? 'Ochish' : 'Bulutni cheklash'}
                </button>
                {u.cert && (
                  <button
                    onClick={() =>
                      confirm('Sertifikat bekor qilinsinmi?') && run({ action: 'revoke', id: u.cert })
                    }
                  >
                    Bekor qilish
                  </button>
                )}
              </div>
            ))}
          </details>
          <details>
            <summary>Darslar, imtihon va fayllar</summary>
            <select aria-label="Tahrir turi" value={type} onChange={(e) => change(1, e.target.value)}>
              <option value="lesson">Dars va namuna</option>
              <option value="exam">Qo‘shimcha imtihon savoli</option>
            </select>
            <select aria-label="Umumiy dars" value={id} onChange={(e) => change(+e.target.value, type)}>
              {all()
                .filter((l) => lookup(l.id, false))
                .map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.id}. {l.title}
                  </option>
                ))}
              {type === 'lesson' && <option value={all().at(-1).id + 1}>Yangi dars</option>}
            </select>
            {['title', 'q', 'formula', 'n', 'tip'].map((f, i) => (
              <label key={f}>
                {['Dars nomi', 'Savol', 'Yechish usuli', 'Sonli javob', 'Izoh'][i]}
                <input
                  value={item[f] ?? ''}
                  type={f === 'n' ? 'number' : 'text'}
                  onChange={(e) => L({ ...item, [f]: f === 'n' ? +e.target.value : e.target.value })}
                />
              </label>
            ))}
            {type==='exam' && <>
              <p>Savol qaysi sinovlarga qo‘shilsin?</p>
              {['lesson','module','checkpoint','final'].map((k,i)=>{
                const scopes=item.scopes||['lesson','module','checkpoint']
                if(k==='checkpoint'&&id>180)return null
                return <label key={k}><input type="checkbox" checked={scopes.includes(k)}
                  onChange={e=>L({...item,scopes:e.target.checked?[...scopes,k]:scopes.filter(x=>x!==k)})}/>
                  {' '}{['Dars testi','Modul imtihoni','Oraliq sinov','Yakuniy imtihon'][i]}</label>
              })}
              <small>Har darsga bitta qo‘shimcha savol saqlanadi. O‘zgarish yangi urinishlarga qo‘llanadi.</small>
            </>}
            {type === 'lesson' && id > 180 && (
              <>
                <label>
                  Modul
                  <select value={item.m ?? 14} onChange={(e) => L({ ...item, m: +e.target.value })}>
                    {modules.map((m, i) => (
                      <option key={i} value={i}>
                        {m}
                      </option>
                    ))}
                  </select>
                </label>
                <PracticeFields item={{ ...item, id }} set={L} />
              </>
            )}
            <button onClick={submitItem}>Saytga saqlash</button>{' '}
            <button className="alt" onClick={() => remove(type + ':' + id)}>
              Asl holat
            </button>
            <p>Qo‘shimcha PDF yoki XLSX · 350 KB gacha</p>
            <input
              aria-label="Qo‘shimcha PDF yoki XLSX"
              type="file"
              accept=".xlsx,.pdf"
              onChange={(e) => {
                let file = e.target.files[0]
                e.target.value = ''
                if (!file || file.size > 350000 || !/\.(pdf|xlsx)$/i.test(file.name))
                  return M('Format yoki hajm mos emas')
                let r = new FileReader()
                r.onload = () => put('file:' + id, { name: file.name, data: r.result.split(',')[1] })
                r.readAsDataURL(file)
              }}
            />
            {panel.files.some((f) => (f.id ?? f) === 'file:' + id) && (
              <button onClick={() => remove('file:' + id)}>Faylni olib tashlash</button>
            )}
          </details>
          <details>
            <summary>E’lonlar</summary>
            <textarea aria-label="E’lon matni" value={info} onChange={(e) => D(e.target.value)} />
            <button onClick={() => put('announcement', info)}>E’lon berish</button>
            <button className="bare" onClick={() => remove('announcement')}>
              Olib tashlash
            </button>
          </details>
          <details>
            <summary>Google orqali kirish</summary>
            <p>
              Google Cloud → OAuth client → Web application. Authorized JavaScript origins uchun{' '}
              {location.origin} manzilini kiriting. Faqat ochiq ID ni joylang.
            </p>
            <input
              aria-label="Google Client ID"
              placeholder="….apps.googleusercontent.com"
              value={client}
              onChange={(e) => C(e.target.value.trim())}
            />
            <button onClick={() => put('google', client)}>Ulash</button>
            <button className="bare" onClick={() => remove('google')}>
              Uzish
            </button>
          </details>
        </>
      )}
      <p role="status">{msg}</p>
    </section>
  )
}
function Leaders() {
  let [rows, L] = S([])
  E(() => {
    if (online)
      api('leaders')
        .then(L)
        .catch(() => {})
  }, [])
  return (
    <section>
      <h2>Ochiq reyting</h2>
      <p>Yakuniy sinovning eng yuqori bali. Ishtirok ixtiyoriy, Sozlamalarda yoqiladi.</p>
      {rows.length ? (
        rows.map((u, i) => (
          <div key={i} className="line">
            {i + 1}. {u.nick} · {u.points}/100
          </div>
        ))
      ) : (
        <small>Ko‘rsatiladigan natija yo‘q.</small>
      )}
    </section>
  )
}
function Certificate({ checkId }) {
  const [c, C] = S(null),
    [qr, R] = S(''),
    [msg, M] = S(''),
    [busy, B] = S(false)
  const id = checkId || db.cert?.id
  const base = (typeof CERT_ORIGIN === 'string' && CERT_ORIGIN) || location.origin
  async function verify(active = () => true) {
    if (!id || !online) return false
    try {
      const current = await api('cert/' + encodeURIComponent(id))
      if (!active()) return false
      if (!current) {
        C(null)
        R('')
        if (!checkId && db.cert?.id === id) {
          delete db.cert
          save()
        }
        M(
          'Reyestrda topilmadi yoki bekor qilingan.' +
            (checkId ? '' : ' Administratorga murojaat qiling yoki qayta olish shartlarini tekshiring.'),
        )
        return false
      }
      C(current)
      M('')
      return true
    } catch {
      if (active()) {
        C(null)
        M('Reyestr bilan bog‘lanib bo‘lmadi. Internetni tekshirib, qayta urining.')
      }
      return false
    }
  }
  E(() => {
    if (!id || !online) return
    let active = true
    const update = () => {
      if (!document.hidden) verify(() => active)
    }
    verify(() => active)
    window.addEventListener('focus', update)
    document.addEventListener('visibilitychange', update)
    const interval = setInterval(update, 60000)
    return () => {
      active = false
      clearInterval(interval)
      window.removeEventListener('focus', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [id])
  E(() => {
    if (!c) return
    let active = true
    const url = new URL('/', base)
    url.searchParams.set('cert', c.id)
    QRCode.toDataURL(url.href, { width: 175 })
      .then((v) => {
        if (active) R(v)
      })
      .catch(() => M('QR kod yaratilmadi.'))
    return () => {
      active = false
    }
  }, [c?.id, base])
  async function issue() {
    if (!keyNow()) return M('Avval Sozlamalarda ismingizni yozing va bulutga saqlang.')
    if (!db.finalAnswers) return M('Avval yakuniy imtihonni bajaring.')
    if (!confirm('Sertifikatdagi ism, sana va ball QR havolasi bor har kimga ko‘rinadi. Davom etasizmi?'))
      return
    B(true)
    try {
      await sync()
      if (last !== JSON.stringify(db)) return M('Avval bulut nusxasini yangilang.')
      const x = await api('exam', { answers: db.finalAnswers,refs:db.finalRefs }, { 'X-HL': keyNow() })
      db.cert = x
      save()
      C(x)
      M('')
    } catch (e) {
      M(e.message)
    } finally {
      B(false)
    }
  }
  async function printCert() {
    if (!qr || !(await verify())) return
    const img = document.querySelector('.cert img')
    if (!img) return
    await img.decode()
    document.body.classList.add('certprint')
    try {
      print()
    } finally {
      document.body.classList.remove('certprint')
    }
  }
  return (
    <section className="certificate">
      <h2>{checkId ? 'Sertifikat tekshiruvi' : 'Kurs sertifikati'}</h2>
      {c ? (
        <>
          <div className="cert">
            <h2>HisobLab</h2>
            <h1>{c.person}</h1>Professional Excel va buxgalteriya • 180 mashg‘ulot
            <p>
              {c.grade}/100 · {new Date(c.created).toLocaleDateString('uz-UZ')}
            </p>
            {qr && <img src={qr} alt="Sertifikatni reyestrda tekshirish uchun QR kod" />}
            <small>{c.id}</small>
            <p>HisobLab o‘quv sertifikati</p>
          </div>
          <button disabled={!qr} onClick={printCert}>
            PDF / Chop etish
          </button>
        </>
      ) : !online && id ? (
        <p>Saqlangan sertifikat holatini tekshirish va chop etish uchun onlayn saytga kiring.</p>
      ) : id ? (
        <>
          {!msg ? <p>Reyestr tekshirilmoqda…</p> : <button onClick={() => verify()}>Qayta tekshirish</button>}
        </>
      ) : !checkId ? (
        <>
          <p>
            180 darsning har birida kamida 80 ball, yakuniy imtihonda kamida 80% to‘g‘ri javob kerak. O‘quv sertifikati davlat malaka
            hujjati hisoblanmaydi.
          </p>
          <button disabled={busy} onClick={issue}>
            Sertifikat olish
          </button>
        </>
      ) : null}
      <p role="status">{msg}</p>
      {checkId && <a href="/">HisobLab</a>}
    </section>
  )
}
function Grid({ a, task, picker }) {
  return (
    <div className="gridbox">
      <table className="data practice-grid" aria-label="Mashq jadvali" data-ref-grid={picker ? '' : undefined}>
        <thead>
          <tr>
            <th />
            {task.cols.map((_, j) => <th key={j} scope="col">{'ABCD'[j]}</th>)}
          </tr>
          <tr>
            <th scope="row">1</th>
            {task.cols.map((title, j) => <th key={j} scope="col" {...picker?.cell('ABCD'[j] + 1)}>{title}</th>)}
          </tr>
        </thead>
        <tbody>
          {task.rows.map((row, r) => (
            <tr key={r}>
              <th scope="row">{r + 2}</th>
              {row.map((v, j) => {
                const key = 'ABCD'[j] + (r + 2)
                return (
                  <td key={key} {...picker?.cell(key)} className={key === a.change ? 'practice-change' : ''}>
                    {task.flags && j === 1
                      ? <span className={v ? 'include' : 'skip'}>{v ? '1 · Qo‘shing' : '0 · O‘tkazing'}</span>
                      : v == null ? <small>—</small>
                      : v === '' ? <small>Bo‘sh</small>
                      : typeof v === 'number' && !['Schyot', 'Kod', 'Yil', 'ID', 'STIR'].includes(a.cols[j])
                        ? fmt(v)
                        : String(v).replaceAll(' ', '·')}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
function exportModule(m) {
  const files = {}
  for (const l of all().filter((a) => a.m === m)) {
    if (!hasPractice(l)) {
      files[l.id + '-dars.txt'] = strToU8([l.title, l.tip, l.q].join('\n\n'))
      continue
    }
    files[l.id + '-dars.xlsx'] = sheet(l)
    const a = lab(l), task = practiceTask(l, a)
    files[l.id + '-dars.txt'] = strToU8(
      [
        l.title,
        a.why,
        ...(builtIn(l.id) ? ['Excel faylidagi «Namuna» varag‘ini ko‘ring. Keyin har bir «Mustaqil» varag‘ini bajaring.'] : steps(l).slice(0, 3)),
        l.q,
        demo(l),
        a.work,
        l.n,
        ...(builtIn(l.id) ? [
          '5 ta mustaqil mashq · har biri 20 ball',
          ...workbookTasks(l).map((a,i) => 'Mustaqil ' + (i+1) + ' — ' + a.q + (a.payments
            ? ' C5:C11 va B16:D17 kataklarini to‘ldiring.' : ' Formulani H3 ga yozing.')),
          'Faylni saqlang va HisobLab saytiga yuklang.',
        ] : [
          'Mustaqil topshiriq',
          task.q,
          task.hint,
          'Qo‘shimcha mashq',
          task.extra,
          'Yechim',
          task.solution || '',
          '=' + rus(a.fx),
          a.n,
        ]),
      ].join('\n\n'),
    )
  }
  download('HisobLab_' + (m + 1) + '_modul.zip', zipSync(files, { level: 0 }))
}
function Walk({ a, task }) {
  return (
    <div className="practice-walk">
      <h3>Yechim</h3>
      <ol>
        {task.hint && <li>{task.hint}</li>}
        {task.solution && <li>{task.solution}</li>}
        {!task.solution && a.change && (
          <li>{a.change} katagidagi yangi qiymatni ishlating. Bu safar {a.change} = {fmt(a.grid[a.change])}.</li>
        )}
      </ol>
      <div className="mint">Javob　{quizNumber(task, a.n)}</div>
      <details>
        <summary>Excel formulasi</summary>
        <p>Excel tiliga mos formulani «{builtIn(task.id) ? 'Mustaqil 1' : 'Mustaqil'}» varag‘idagi H3 katagiga yozing.</p>
        <small>Inglizcha</small>
        <pre>={a.fx}</pre>
        {rus(a.fx) !== a.fx && <><small>Ruscha</small><pre>={rus(a.fx)}</pre></>}
        {a.change && <p>Yuklab olinadigan fayl asl misolga tegishli. Yangi qiymatni alohida nusxada sinang.</p>}
        <details>
          <summary>Formula qanday ishlaydi?</summary>
          <ul>{ranges(a).map(k => <li key={k}>{k}</li>)}</ul>
          {trace(a).map((t, i) => <pre key={i}>{t}</pre>)}
        </details>
      </details>
    </div>
  )
}
const shownCell=v=>v===''?'bo‘sh katak':typeof v==='string'?'«'+v+'»':fmt(v)
function LessonLab({ l, record, practice = false }) {
  const base = lab(l),
    [example, A] = S(null),
    [f, F] = S(''),
    [reply, B] = S(''),
    [solution, H] = S(false),
    [hint, Y] = S(false)
  const a = example || base,
    task = practiceTask(l, a),
    opts = newExamples(l, base),
    graded = !practice && !a.change,
    spaces = Object.values(a.grid).some(v => typeof v === 'string' && (v.trim() !== v || v.includes('  '))),
    isFormula = f.trim().startsWith('=')
  const enabled = pilotLesson(l.id)
  const picker = useCellPicker(enabled, f, v => { F(v); B('') })
  function check(e) {
    e.preventDefault()
    const v = f.trim()
    if (!v) return
    const msg = isFormula
      ? inspect(a, v)
      : checkNumber(v, a.n, task.unit) ? '' : 'Javob mos kelmadi.'
    B(msg ? msg + (hint ? '' : ' «Ishora»ni ochib, qayta urinib ko‘ring.')
      : 'To‘g‘ri! ' + quizNumber(task, a.n) + (isFormula ? ' · Formula ham to‘g‘ri.' : ''))
    if (graded) record(msg ? 0 : 100, isFormula ? 'Formula' : 'Sonli javob')
  }
  return (
    <>
      <h2>{practice ? 'Mashq' : 'Mustaqil topshiriq'}</h2>
      <p className="mint">{task.q}</p>
      <Grid a={a} task={task} picker={enabled ? picker : null} />
      {enabled && <PickHelp picker={picker} />}
      {spaces && <p><small>Har bir «·» bitta bo‘sh joyni bildiradi.</small></p>}
      {a.change && <p role="status">{a.change} katagida {shownCell(base.grid[a.change])} o‘rniga <b>{shownCell(a.grid[a.change])}</b> yozildi.</p>}
      <form className="practice-form" onSubmit={check}>
        <label>
          <b>Javobingiz{task.unit && ' (%)'}</b>
          <input
            aria-label="H3 formula yoki son"
            required
            value={f}
            placeholder="Son yoki = bilan boshlanadigan formula"
            onChange={(e) => {
              F(e.target.value)
              B('')
            }}
            {...picker.field}
          />
        </label>
        <small>{graded ? 'To‘g‘ri javob uchun 100 ball olasiz.' : 'Bu mashq uchun ball yozilmaydi.'}</small>
        <div className="wrap">
          <button>Tekshirish</button>
          {task.hint && (
            <button type="button" className="alt" aria-expanded={hint} onClick={() => Y(!hint)}>Ishora</button>
          )}
          {opts.length > 0 && (
            <button
              type="button"
              className="alt"
              onClick={() => {
                picker.reset()
                A(a.change ? null : opts[Math.floor(Math.random() * opts.length)])
                F('')
                B('')
                H(false)
                Y(false)
              }}
            >
              {a.change ? 'Asl misol' : 'Yangi misol'}
            </button>
          )}
        </div>
      </form>
      {hint && <p className="practice-hint">{task.hint}</p>}
      {reply && <div role="status" className="mint">{reply}</div>}
      <button className="bare" aria-expanded={solution} onClick={() => H(!solution)}>
        Yechimni {solution ? 'yopish' : 'ko‘rsatish'}
      </button>
      {solution && <Walk a={a} task={task} />}
      {task.extra && !a.change && (
        <details className="practice-extra">
          <summary>Qo‘shimcha mashq</summary>
          <p>{task.extra}</p>
          <small>Bu ixtiyoriy mashq. Jadvalni o‘zgartirsangiz, alohida nusxada ishlang.</small>
        </details>
      )}
    </>
  )
}
function Learn({ l, step }) {
  if (!hasPractice(l))
    return step === 0 ? (
      <>
        <h2>{l.title}</h2>
        <p>{l.tip}</p>
      </>
    ) : (
      <>
        <h2>Savol</h2>
        <p>{l.q}</p>
        <details>
          <summary>Yechimni ko‘rsatish</summary>
          <pre>{l.formula}</pre>
          <p>{fmt(l.n)}</p>
        </details>
      </>
    )
  let a = lab(l),
    s = steps(l),
    guide = studio[l.id - 96]
  return step === 0 ? (
    <>
      <h2>{l.title}</h2>
      <p>{a.why}</p>
      <div className="mint">{version(l.m, db.ver || '2016')}</div>
      <h3>1. Ish joyini tayyorlang</h3>
      <p>{s[0]}</p>
      {guide && (
        <div>
          <h3>{guide[0]}</h3>
          <p>{guide[1]}</p>
          <pre>{guide[2]}</pre>
          {l.m === 8 && (
            <small>
              M misolida Source — avvalgi qadam nomi. Zarur bo‘lsa o‘z so‘rovingizdagi nomga almashtiring.
            </small>
          )}
          <p className="mint">{guide[3]}</p>
        </div>
      )}
      <h3>2. Asosiy qoida</h3>
      <p>{s[1]}</p>
      {breakdown(l, a).map((t, i) => (
        <p key={i} className="mint">
          {t}
        </p>
      ))}
      <h3>3. Xatoni aniqlash</h3>
      <p>{s[2]}</p>
      <details>
        <summary>Dars rejasi va uyga vazifa</summary>
        <p>
          Vaqtning dastlabki choragini qoida va namunaga, yarmini amaliyotga, qolganini nazorat va xulosaga
          ajrating.
        </p>
        {morePractice(l, a)}
      </details>
    </>
  ) : (
    <>
      <h2>Ishlangan misol</h2>
      <p>{l.q}</p>
      <h3>1. Qiymatlarni ajrating</h3>
      <p>{a.work}</p>
      <h3>2. Amalda bajaring</h3>
      <pre>{demo(l)}</pre>
      {l.formula.startsWith('=') && <pre>EN　{eng(l.formula)}</pre>}
      <p>{l.tip}</p>
      <h3>3. Tekshiring</h3>
      <p className="mint">Natija　{fmt(l.n)}</p>
      <p>{s[2]}</p>
    </>
  )
}
const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/[‘’ʻ']/g, '')
    .replace(/[^a-zа-яё0-9$]+/gi, ' ')
    .trim()
function tokens(s) {
  return normalize(s)
    .split(' ')
    .filter((x) => x.length > 1)
    .flatMap((x) => [
      x,
      x,
      ...Array.from({ length: Math.max(0, x.length - 2) }, (_, i) => '#' + x.slice(i, i + 3)),
    ])
}
function rankLessons(q) {
  const data = all().map((l) => {
    let a = lab(l)
    return [
      l,
      tokens(
        [
          l.title,
          l.title,
          l.formula,
          eng(l.formula),
          l.tip,
          l.q,
          a.why,
          a.ask,
          hasPractice(l) ? practiceQuestion(l).q : '',
          ...(l.id === 1 ? ['F4 dollar mutlaq aralash nisbiy havola'] : []),
        ].join(' '),
      ),
    ]
  })
  let freq = new Map(),
    vec = (t) => {
      let m = new Map()
      for (let x of t) m.set(x, (m.get(x) || 0) + 1)
      let v = [...m].map(([x, n]) => [x, (1 + Math.log(n)) * Math.log(1 + data.length / (freq.get(x) || 1))]),
        norm = Math.hypot(...v.map((x) => x[1])) || 1
      return new Map(v.map(([x, w]) => [x, w / norm]))
    }
  for (let [, t] of data) for (let x of new Set(t)) freq.set(x, (freq.get(x) || 0) + 1)
  let search = vec(tokens(q))
  return data
    .map(([l, t]) => [l, [...vec(t)].reduce((s, [x, w]) => s + w * (search.get(x) || 0), 0)])
    .sort((x, y) => y[1] - x[1])
    .filter((x) => x[1] > 0.04)
    .slice(0, 3)
}
function Tutor({ open }) {
  const [q, T] = S(''),
    [hits, H] = S([]),
    [answer, A] = S(''),
    [active, D] = S(false)
  async function ask(text) {
    T(text)
    let h = rankLessons(text)
    H(h)
    A(h.length ? '' : 'Aniq mavzu topilmadi. Funksiya yoki amal nomini yozing.')
  }
  async function ai() {
    D(true)
    try {
      if (!window.LanguageModel || (await window.LanguageModel.availability()) !== 'available') throw Error()
      let session = await window.LanguageModel.create(),
        a = hits[0][0]
      A(
        await session.prompt(
          'O‘zbek tilida ushbu o‘quvchi savoliga qisqa javob yoz. Faqat manbadagi faktlar bilan cheklan. Manba: ' +
            lab(a).why +
            ' ' +
            a.tip +
            ' ' +
            a.formula +
            ' Savol: ' +
            q,
        ),
      )
      session.destroy()
    } catch {
      A('Qurilmada til modeli tayyor emas. Quyida kurs materialidan olingan javob bor.')
    } finally {
      D(false)
    }
  }
  return (
    <section>
      <h2>Dars yordamchisi</h2>
      <p>Mahalliy model savolga yaqin mavzularni topadi. Konspekt va fayllaringiz tashqariga yuborilmaydi.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          ask(q)
        }}
      >
        <input
          aria-label="Yordamchiga savol"
          required
          value={q}
          placeholder="F4 nima qiladi?"
          onChange={(e) => T(e.target.value)}
        />
        <button>Javob olish</button>
      </form>
      <div className="wrap">
        {['F4', 'SUMIFS', 'Bank solishtiruvi', 'VLOOKUP'].map((s) => (
          <button key={s} className="alt" onClick={() => ask(s)}>
            {s}
          </button>
        ))}
      </div>
      {answer && <p className="mint">{answer}</p>}
      {hits.map(([a], i) => (
        <div key={i}>
          <h3>
            {a.id}. {a.title}
          </h3>
          {!i && (
            <>
              <p>
                {lab(a).why} {a.tip}
              </p>
              <pre>{a.formula}</pre>
              <p>{a.q}</p>
              <p>{lab(a).work}</p>
              <button className="alt" disabled={active} onClick={ai}>
                {active ? 'Tayyorlanmoqda…' : 'Qurilma AI bilan izohlash'}
              </button>
            </>
          )}
          <button className="bare" onClick={() => open(a.id)}>
            Darsni ochish →
          </button>
        </div>
      ))}
    </section>
  )
}
function ExtraFile({ l }) {
  let [file, F] = S(null)
  E(() => {
    if (!online) return
    let active = true
    const update = () =>
      api('file/' + l.id)
        .then((file) => {
          if (active) F(file)
        })
        .catch(() => {})
    update()
    window.addEventListener('focus', update)
    return () => {
      active = false
      window.removeEventListener('focus', update)
    }
  }, [l.id])
  return file ? (
    <button
      className="alt full"
      onClick={() =>
        download(
          file.name,
          Uint8Array.from(atob(file.data), (c) => c.charCodeAt(0)),
        )
      }
    >
      Qo‘shimcha fayl
    </button>
  ) : null
}

// Browser entry point
const certId = new URLSearchParams(location.search).get('cert')
createRoot(document.querySelector('#root')).render(
  certId ? (
    <div className="layout">
      <article>
        <Certificate checkId={certId} />
      </article>
    </div>
  ) : (
    <App />
  ),
)

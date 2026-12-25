import React, { useState } from 'react'
import { translate, pairs } from './formula-kit.mjs'
import { assignment, makeReport, summarize } from './cohort.mjs'
import { download } from './excel.js'
import { ArrowLeftRight, GraduationCap, NotebookPen } from 'lucide-react'

const errors = {
  start: ['Formulani = bilan boshlang.', 'Начните формулу со знака =.', 'Start the formula with =.'],
  quote: [
    'Qo‘shtirnoq yoki varaq nomini yoping.',
    'Закройте кавычки.',
    'Close the quoted text or sheet name.',
  ],
  bracket: [
    'Ochilgan va yopilgan qavslarni tekshiring.',
    'Проверьте парные скобки.',
    'Check for unmatched parentheses.',
  ],
  separator: [
    'EN uchun vergul, RU uchun nuqtali vergul ishlating.',
    'Разделитель аргументов — запятая для EN и точка с запятой для RU.',
    'Use commas for EN arguments and semicolons for RU.',
  ],
  unsupported: [
    'Massiv va jadval havolalari qo‘llanmaydi.',
    'Массивы и структурированные ссылки не поддерживаются.',
    'Arrays and structured references are unsupported.',
  ],
  function: ['Lug‘atda funksiya topilmadi', 'Функции нет в словаре', 'Unknown function'],
}
const examples = [
  '=SUMIF(A2:A5,"Bank",B2:B5)',
  '=IF(B2>0,ROUND(B2*1.2,2),0)',
  '=VLOOKUP(E2,A2:C9,3,FALSE)',
]
function Translator({ t }) {
  const [lang, setLang] = useState('en'),
    [input, setInput] = useState(examples[0]),
    [msg, setMsg] = useState('')
  let output = '',
    error = ''
  try {
    output = translate(input, lang)
  } catch (e) {
    error = t(...(errors[e.code] || errors.start)) + (e.detail ? ' · ' + e.detail : '')
  }
  function change(v) {
    setInput(v)
    setMsg('')
  }
  const source = lang === 'en' ? 'EN' : 'RU',
    target = lang === 'en' ? 'RU' : 'EN'
  return (
    <section>
      <div className="wrap">
        <h2>{t('Formula tarjimoni', 'Перевод формул', 'Formula translator')}</h2>
        <button
          className="alt"
          onClick={() => {
            setLang(lang === 'en' ? 'ru' : 'en')
            change(output || '')
          }}
        >
          {source}
          <ArrowLeftRight />
          {target}
        </button>
      </div>
      <p>
        {t(
          'Funksiya nomlari va ajratkichlar o‘zgaradi. Matn va kataklar saqlanadi.',
          'Меняются названия функций и разделители. Текст и ссылки сохраняются.',
          'Translate function names and separators while keeping text and cell references.',
        )}
      </p>
      <div className="wrap">
        {examples.map((x, i) => (
          <button className="alt" key={x} onClick={() => change(lang === 'en' ? x : translate(x))}>
            {['SUMIF', 'IF + ROUND', 'VLOOKUP'][i]}
          </button>
        ))}
      </div>
      <div className="cols">
        <label>
          {source}
          <textarea
            spellCheck={false}
            maxLength={2048}
            value={input}
            onChange={(e) => change(e.target.value)}
          />
        </label>
        <label>
          {target}
          <textarea readOnly value={output} onFocus={(e) => e.target.select()} />
        </label>
      </div>
      {error ? (
        <p role="alert">{error}</p>
      ) : (
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(output)
              setMsg(t('Nusxalandi', 'Скопировано', 'Copied'))
            } catch {
              setMsg(
                t(
                  'Natijani tanlab nusxalang',
                  'Скопируйте результат вручную',
                  'Select the output and copy it manually',
                ),
              )
            }
          }}
        >
          {t('Nusxa olish', 'Копировать', 'Copy')}
        </button>
      )}{' '}
      <span role="status">{msg}</span>
      <p>
        <small>
          {t(
            'Tarjimon formulani hisoblamaydi.',
            'Переводчик не вычисляет результат.',
            'Translation does not evaluate the formula.',
          )}
        </small>
      </p>
      <details>
        <summary>
          {t('Funksiyalar lug‘ati', 'Словарь функций', 'Function glossary')} · {pairs.length}
        </summary>
        <div className="hlPairs">
          {pairs.map(([r, e]) => (
            <code key={e}>
              {e} → {r}
            </code>
          ))}
        </div>
      </details>
    </section>
  )
}
const accounts = {
  5010: ['Kassa', 'Касса', 'Cash on hand'],
  5110: ['Bank', 'Банк', 'Bank account'],
  4010: ['Xaridor qarzi', 'Долг покупателя', 'Receivables'],
  6010: ['Yetkazib beruvchiga qarz', 'Долг поставщику', 'Payables'],
}
const cases = [
  [
    [
      'Bankdan kassaga 800 000 so‘m olindi.',
      'Из банка в кассу получено 800 000 сумов.',
      'Withdraw 800,000 UZS from the bank into the cash register.',
    ],
    '5010',
    '5110',
    [
      'Kassadagi pul ortadi, bankdagi pul kamayadi.',
      'Наличные растут, остаток в банке уменьшается.',
      'Cash on hand rises and the bank balance falls.',
    ],
  ],
  [
    [
      'Xaridor 2 000 000 so‘m qarzini bank orqali to‘ladi.',
      'Покупатель погасил долг 2 000 000 сумов через банк.',
      'A customer paid an outstanding invoice of 2,000,000 UZS by bank transfer.',
    ],
    '5110',
    '4010',
    [
      'Bankdagi pul ortadi, xaridor qarzi kamayadi.',
      'Остаток в банке растёт, долг покупателя уменьшается.',
      'The bank balance rises and receivables fall.',
    ],
  ],
  [
    [
      'Yetkazib beruvchiga mavjud qarz uchun bankdan 900 000 so‘m to‘landi.',
      'Долг поставщику в 900 000 сумов погашен с расчётного счёта.',
      'Pay 900,000 UZS of existing supplier debt by bank transfer.',
    ],
    '6010',
    '5110',
    [
      'Majburiyat va bankdagi pul kamayadi.',
      'Обязательство и остаток в банке уменьшаются.',
      'Both payables and the bank balance decrease.',
    ],
  ],
]
function Journal({ t }) {
  const [i, setI] = useState(0),
    [dt, D] = useState(''),
    [kt, K] = useState(''),
    [seen, S] = useState(false)
  const [prompt, d, c, hint] = cases[i]
  const select = (name, v, set) => (
    <label>
      {name}
      <select
        value={v}
        onChange={(e) => {
          S(false)
          set(e.target.value)
        }}
      >
        <option value="">—</option>
        {Object.keys(accounts).map((k) => (
          <option key={k} value={k}>
            {k} · {t(...accounts[k])}
          </option>
        ))}
      </select>
    </label>
  )
  return (
    <section>
      <h2>
        {i + 1} / {cases.length}
      </h2>
      <p>{t(...prompt)}</p>
      <div className="cols">
        {select(t('Debet', 'Дебет', 'Debit'), dt, D)}
        {select(t('Kredit', 'Кредит', 'Credit'), kt, K)}
      </div>
      <div className="wrap">
        <button disabled={!dt || !kt} onClick={() => S(true)}>
          {t('Tekshirish', 'Проверить', 'Check')}
        </button>
        <button
          className="alt"
          onClick={() => {
            D('')
            K('')
            S(false)
            setI((i + 1) % cases.length)
          }}
        >
          {t('Keyingi misol', 'Следующий пример', 'Next example')}
        </button>
      </div>
      {seen && (
        <p role="status">
          {dt === d && kt === c
            ? t('To‘g‘ri', 'Верно', 'Correct')
            : t('Qayta tekshiring', 'Проверьте ещё раз', 'Try again')}{' '}
          · {t(...hint)}
        </p>
      )}
      <p>
        <a
          href="https://lex.uz/uz/acts/-7282737"
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--gr)' }}
        >
          21-son BHMS · LexUZ
        </a>
      </p>
    </section>
  )
}
function ClassView({ t, db, open, date }) {
  const [group, G] = useState('LAB-01'),
    [alias, A] = useState(''),
    [first, F] = useState('1'),
    [last, L] = useState('5'),
    [message, M] = useState(''),
    [stats, R] = useState(null)
  const today = date()
  const reset = () => {
    M('')
    R(null)
  }
  const field = (name, v, set, number = false) => (
    <label>
      {name}
      <input
        value={v}
        type={number ? 'number' : 'text'}
        min={number ? 1 : undefined}
        max={number ? 180 : undefined}
        maxLength={16}
        onChange={(e) => {
          reset()
          set(number ? e.target.value : e.target.value.toUpperCase())
        }}
      />
    </label>
  )
  const save = (name, data) =>
    download(name + '.json', JSON.stringify(data, null, 2), 'application/json')
  let task
  try {
    task = assignment(group, +first, +last)
  } catch {}
  const failure = t(
    'Guruh, sana, dars raqamlari va takroriy kodlarni tekshiring.',
    'Проверьте группу, дату, номера уроков и повторы кодов.',
    'Check the group, date, lesson range and duplicate codes.',
  )
  async function load(e, teacher) {
    const files = Array.from(e.target.files)
    e.target.value = ''
    reset()
    if (!files.length) return
    try {
      if (files.length > 300 || files.some((f) => f.size > 1024)) throw Error()
      const items = await Promise.all(files.map(async (f) => JSON.parse(await f.text())))
      if (teacher) {
        R(summarize(items, task, today))
        return
      }
      const a = items[0]
      if (a.tag !== 'HisobLab/class/1' || a.alias) throw Error()
      assignment(a.group, a.first, a.last)
      G(a.group)
      F(String(a.first))
      L(String(a.last))
      M(t('Vazifa ochildi', 'Задание открыто', 'Assignment loaded'))
    } catch {
      M(failure)
    }
  }
  const desc = [
    t('Hisobotlar', 'Отчёты', 'Reports'),
    t('Bugun faol', 'Активны сегодня', 'Active today'),
    t('30 kunda faol', 'Активны за 30 дней', 'Active in 30 days'),
    t('Kamida 2 kun', 'От двух дней', 'Two or more days'),
    t('O‘tilgan darslar', 'Пройдено уроков', 'Lessons passed'),
    t('Mashq urinishlari', 'Попытки', 'Practice attempts'),
  ]
  return (
    <>
      <section>
        <h2>{t('Guruh vazifasi', 'Групповое задание', 'Group assignment')}</h2>
        <p>
          {t(
            'O‘qituvchi dars oralig‘ini belgilaydi va JSON faylini guruhga beradi. O‘quvchi faylni shu yerda ochadi.',
            'Преподаватель задаёт диапазон и передаёт файл JSON группе. Ученик открывает его здесь.',
            'Teachers choose a lesson range and share the JSON file. Learners load the file here.',
          )}
        </p>
        {field(t('Guruh kodi', 'Код группы', 'Group code'), group, G)}
        <div className="cols">
          {field(t('Birinchi dars', 'Первый урок', 'First lesson'), first, F, true)}
          {field(t('Oxirgi dars', 'Последний урок', 'Last lesson'), last, L, true)}
        </div>
        {!task && <p role="alert">{failure}</p>}
        <div className="wrap">
          <button disabled={!task} onClick={() => save('task-' + group, task)}>
            {t('Vazifani yuklash', 'Скачать задание', 'Download assignment')}
          </button>
          <button className="alt" disabled={!task} onClick={() => open(+first)}>
            {t('Darsni boshlash', 'Начать урок', 'Start lesson')}
          </button>
        </div>
        <label>
          {t('Vazifa faylini ochish', 'Открыть задание', 'Load assignment')}
          <input type="file" accept=".json" onChange={(e) => load(e, false)} />
        </label>
      </section>
      <section>
        <h2>{t('O‘quvchi hisoboti', 'Отчёт ученика', 'Learner report')}</h2>
        {field(t('Ismsiz kod', 'Код без имени', 'Anonymous code') + ' · A–Z, 0–9, - (2–16)', alias, A)}
        <p>
          {t(
            'Ism yoki telefon yozmang. Faylda kod, sana, guruh, dars oralig‘i va umumiy natijalar bo‘ladi. Faqat o‘z roziligingiz bilan ulashing.',
            'Не пишите имя или телефон. Файл содержит код, дату, группу, диапазон и итоговые показатели. Делитесь добровольно.',
            'Do not enter a name or phone number. The file contains a code, date, group, range and totals. Sharing is voluntary.',
          )}
        </p>
        <button
          disabled={!task || !/^[A-Z0-9-]{2,16}$/.test(alias)}
          onClick={() => save('report-' + group + '-' + alias, makeReport(db, task, alias, today))}
        >
          {t('Hisobotni yuklash', 'Скачать отчёт', 'Download report')}
        </button>
      </section>
      <section>
        <h2>{t('O‘qituvchi kabineti', 'Кабинет преподавателя', 'Teacher dashboard')}</h2>
        <label>
          {t(
            'Bugungi hisobotlarni birga tanlang',
            'Выберите отчёты за сегодня',
            'Select today’s reports together',
          )}{' '}
          · {today}
          <input type="file" multiple accept=".json" disabled={!task} onChange={(e) => load(e, true)} />
        </label>
        {stats && (
          <>
            <div className="hlPairs">
              {Object.values(stats).map((v, i) => (
                <div key={i}>
                  <small>{desc[i]}</small>
                  <h2>{v}</h2>
                </div>
              ))}
            </div>
            <button onClick={() => save('summary-' + group, { ...task, asOf: today, ...stats })}>
              {t('Jamlama', 'Сводка', 'Summary')} ↓
            </button>
          </>
        )}
        <p>
          <small>
            {t(
              'Faqat tanlangan hisobotlar hisoblanadi. Faollik barcha darslardagi daqiqalarga, urinishlar oxirgi 300 yozuvga asoslangan. Fayllar serverga yuborilmaydi.',
              'Сводка по выбранным отчётам. Активность по минутам всего курса, попытки из последних 300 записей. Файлы остаются на устройстве.',
              'Only selected reports count. Activity uses minutes across the course, attempts use the last 300 records. Files stay on this device.',
            )}
          </small>
        </p>
      </section>
      {message && <p role="status">{message}</p>}
    </>
  )
}
export default function Classroom(props) {
  const [lang, setLang] = useState(0),
    [page, setPage] = useState(0)
  const t = (...options) => options[lang]
  const tabs = [
    [ArrowLeftRight, t('Tarjimon', 'Переводчик', 'Translator')],
    [NotebookPen, t('Provodkalar', 'Проводки', 'Journal entries')],
    [GraduationCap, t('Guruh', 'Группа', 'Classroom')],
  ]
  return (
    <div className="hlClass" lang={['uz', 'ru', 'en'][lang]}>
      <div className="wrap">
        {tabs.map(([Icon, name], i) => (
          <button
            key={i}
            aria-pressed={page === i}
            className={page === i ? '' : 'alt'}
            onClick={() => setPage(i)}
          >
            <Icon />
            {name}
          </button>
        ))}
        <select
          aria-label="Til / Язык / Language"
          style={{ width: 'auto', margin: 0 }}
          value={lang}
          onChange={(e) => setLang(+e.target.value)}
        >
          <option value="0">O‘zbekcha</option>
          <option value="1">Русский</option>
          <option value="2">English</option>
        </select>
      </div>
      {page === 0 ? (
        <Translator t={t} />
      ) : page === 1 ? (
        <Journal t={t} />
      ) : (
        <ClassView {...props} t={t} />
      )}
    </div>
  )
}

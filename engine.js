import { labs } from './course.js'
export const ru =
  'СУММЕСЛИМН SUMIFS СЧЁТЕСЛИМН COUNTIFS СУММЕСЛИ SUMIF СЧЁТЕСЛИ COUNTIF СУММПРОИЗВ SUMPRODUCT СУММ SUM СРЗНАЧЕСЛИ AVERAGEIF СРЗНАЧ AVERAGE ВПР VLOOKUP ГПР HLOOKUP ПОИСКПОЗ MATCH ИНДЕКС INDEX ЕСЛИОШИБКА IFERROR ЕСЛИ IF ИЛИ OR И AND ОКРУГЛ ROUND ОКРУГЛВВЕРХ ROUNDUP МИН MIN МАКС MAX ЦЕЛОЕ INT ОСТАТ MOD ПРОМЕЖУТОЧНЫЕ.ИТОГИ SUBTOTAL НАИБОЛЬШИЙ LARGE РАНГ RANK РАНГ.РВ RANK.EQ ВЫБОР CHOOSE ДЛСТР LEN ЗНАЧЕН VALUE ЛЕВСИМВ LEFT ПРАВСИМВ RIGHT ПСТР MID СЖПРОБЕЛЫ TRIM ДАТА DATE ДЕНЬ DAY КОНМЕСЯЦА EOMONTH ЧИСТРАБДНИ NETWORKDAYS СЧЁТЗ COUNTA СЧЁТ COUNT ТЕКСТ TEXT ЧПС NPV ПОДСТАВИТЬ SUBSTITUTE'.split(
    ' ',
  )
const dict = Object.fromEntries(ru.flatMap((s, i) => (i % 2 ? [[s, ru[i - 1]]] : [])))
const outside = (f, fn) =>
  f
    .split(/("[^"]*")/)
    .map((part, i) => (i % 2 ? part : fn(part)))
    .join('')
export const rus = (f) =>
  outside(f, (f) => f.replace(/[A-Z.]+(?=\()/g, (s) => dict[s] || s).replaceAll(',', ';'))
export const eng = (f) =>
  outside(f, (f) =>
    f
      .toUpperCase()
      .replace(/(?<![A-ZА-ЯЁ0-9_])(ЛОЖЬ|FALSE|ИСТИНА|TRUE)(?![A-ZА-ЯЁ0-9_])(?:\(\))?/g,(_,s)=>['ЛОЖЬ','FALSE'].includes(s)?'0':'1')
      .replace(/[А-ЯЁ.]+(?=\()/g, (s) => (ru.includes(s) ? ru[ru.indexOf(s) + 1] : s))
      .replaceAll(';', ','),
  )
const arr = (x) => (Array.isArray(x) ? x.flat() : [x]),
  one = (x) => arr(x)[0],
  bad = () => {
    throw Error('Formulani, oraliqni va argumentlarni tekshiring.')
  },
  vec = (a, b, fn) =>
    Array.isArray(a) || Array.isArray(b)
      ? Array.from({ length: Math.max(arr(a).length, arr(b).length) }, (_, i) =>
          fn(arr(a)[i % arr(a).length], arr(b)[i % arr(b).length]),
        )
      : fn(a, b)
function cmp(x, y, o) {
  if (!isNaN(x) && !isNaN(y)) {
    x = +x
    y = +y
  } else {
    x = String(x).toUpperCase()
    y = String(y).toUpperCase()
  }
  return { '=': x === y, '<>': x !== y, '>': x > y, '<': x < y, '>=': x >= y, '<=': x <= y }[o]
}
function match(v, t) {
  let [, o, s] = String(t).match(/^(>=|<=|<>|>|<|=)?(.*)$/)
  return cmp(v, s, o || '=')
}
const sum = (v) => v.reduce((s, n) => s + Number(n || 0), 0),
  day = 86400000
const arity = {
  COUNTIF:[2,2],AVERAGEIF:[2,3],SUMIF:[2,3],IF:[3,3],IFERROR:[2,2],
  INT:[1,1],ABS:[1,1],MOD:[2,2],ROUNDUP:[2,2],ROUND:[2,2],MATCH:[2,3],
  INDEX:[2,3],VLOOKUP:[3,4],HLOOKUP:[3,4],LARGE:[2,2],RANK:[2,3],'RANK.EQ':[2,3],
  LEN:[1,1],VALUE:[1,1],TRIM:[1,1],LEFT:[1,2],RIGHT:[1,2],MID:[3,3],
  TEXT:[2,2],SUBSTITUTE:[3,3],DATE:[3,3],DAY:[1,1],EOMONTH:[2,2],NETWORKDAYS:[2,3]
}
function call(name, args) {
  const bounds=arity[name]
  if ((bounds && (args.length<bounds[0] || args.length>bounds[1])) ||
      (name==='COUNTIFS' && args.length%2!==0) ||
      (name==='SUMIFS' && (args.length<3 || args.length%2!==1)))
    throw Error(name+' argumentlari soni mos emas yoki bu ko‘rinish qo‘llanmaydi.')
  let [a, b, c, d] = args,
    v = arr(a),
    z = args.flat(3),
    u = one(a)
  const filter = (p) => v.map((x, i) => p.every((_, j) => j % 2 || match(arr(p[j])[i], p[j + 1])))
  switch (name) {
    case 'SUM':
      return sum(z)
    case 'MAX':
      return Math.max(...z)
    case 'MIN':
      return Math.min(...z)
    case 'AVERAGE':
      return sum(z) / z.length
    case 'COUNT':
      return z.filter((n) => typeof n === 'number').length
    case 'COUNTA':
      return z.filter((n) => n !== '').length
    case 'COUNTIF':
      return Array.isArray(b)
        ? arr(b).map((t) => v.filter((x) => match(x, t)).length)
        : v.filter((x) => match(x, b)).length
    case 'COUNTIFS':
      return filter(args).filter(Boolean).length
    case 'SUMIFS':
      return sum(v.filter((_, i) => filter(args.slice(1))[i]))
    case 'AVERAGEIF':
    case 'SUMIF': {
      let values = arr(c ?? a).filter((_, i) => match(v[i], b))
      return sum(values) / (name === 'SUMIF' ? 1 : values.length)
    }
    case 'SUMPRODUCT':
      return sum(v.map((x, i) => args.reduce((s, r) => s * arr(r)[i], 1)))
    case 'IF':
      return a ? b : c
    case 'IFERROR':
      return !Number.isFinite(+a) ? b : a
    case 'AND':
      return z.every(Boolean)
    case 'OR':
      return z.some(Boolean)
    case 'INT':
      return Math.floor(a)
    case 'ABS':
      return Math.abs(a)
    case 'MOD':
      return a - b * Math.floor(a / b)
    case 'ROUNDUP':
    case 'ROUND':
      return (Math.sign(a) * Math[name === 'ROUND' ? 'round' : 'ceil'](Math.abs(a) * 10 ** b)) / 10 ** b
    case 'MATCH': {
      if (![0,1,-1,undefined].includes(c)) bad()
      let i = c===0 ? arr(b).findIndex((x) => cmp(x,a,'=')) :
        arr(b).findLastIndex(x=>cmp(x,a,c===-1?'>=':'<='))
      return i < 0 ? NaN : i + 1
    }
    case 'INDEX':
      return a[b - 1]?.[c - 1 || 0] ?? NaN
    case 'VLOOKUP':
    case 'HLOOKUP': {
      let rows = name === 'VLOOKUP' ? b : b[0].map((_, i) => b.map((r) => r[i]))
      let row = d === 0 ? rows.find((r) => cmp(r[0], a, '=')) : rows.filter((r) => cmp(r[0], a, '<=')).at(-1)
      return row?.[c - 1] ?? NaN
    }
    case 'LARGE':
      return v.slice().sort((x, y) => y - x)[b - 1]
    case 'RANK.EQ':
    case 'RANK':
      return 1 + arr(b).filter((x) => (c ? x < a : x > a)).length
    case 'CHOOSE':
      return args[a]
    case 'LEN':
      return String(u).length
    case 'VALUE':
      return +u
    case 'TRIM':
      return vec(a, 0, (x) => String(x).trim().replace(/ +/g, ' '))
    case 'LEFT':
      return String(u).slice(0, b ?? 1)
    case 'RIGHT':
      return b===0?'':String(u).slice(-(b ?? 1))
    case 'MID':
      return String(u).slice(b - 1, b - 1 + c)
    case 'TEXT':
      return String(u).padStart(b.length, '0')
    case 'SUBSTITUTE':
      return String(u).replaceAll(b, c)
    case 'DATE':
      return Date.UTC(a, b - 1, c) / day + 25569
    case 'DAY':
      return new Date((u - 25569) * day).getUTCDate()
    case 'EOMONTH': {
      let x = new Date((u - 25569) * day)
      return Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + b + 1, 0) / day + 25569
    }
    case 'NETWORKDAYS': {
      if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || Math.abs(b-a)>5000) bad()
      if (a>b) return -call('NETWORKDAYS', [b,a,...args.slice(2)])
      const holidays=new Set(arr(c).filter(x=>x!=='' && x!==undefined).map(Number))
      if (holidays.has(NaN)) throw Error('Bayram sanasini DATE bilan yoki sana katagi orqali kiriting.')
      let n = 0
      for (let i = a; i <= b; i++) if (!holidays.has(i) && ![0, 6].includes(new Date((i - 25569) * day).getUTCDay())) n++
      return n
    }
    default:
      throw Error(name + ' simulyatorda qo‘llanmaydi. Excelda hisoblab, faylni yuklang.')
  }
}
export function calc(f, g, log = []) {
  const show = (x) =>
    Array.isArray(x)
      ? '[' + x.map(show).join(' · ') + ']'
      : typeof x === 'number'
        ? Number.isFinite(x)
          ? String(+x.toFixed(6))
          : 'xato'
        : x === true
          ? 'rost'
          : x === false
            ? 'yolg‘on'
            : x === ''
              ? 'bo‘sh'
              : String(x)
  const note = (label, x) => {
    log.push(label + ' → ' + show(x))
    return x
  }
  if (!f || f.length > 250) bad()
  let tokens =
      eng(f)
        .replace(/^=/, '')
        .replaceAll('$', '')
        .match(/"[^"]*"|[A-Z][A-Z0-9.]*|\d+(?:\.\d+)?|>=|<=|<>|[^\s]/g) || [],
    i = 0,
    peek = () => tokens[i],
    take = () => tokens[i++],
    eat = (x) => (peek() === x ? (i++, true) : false),
    need = (x) => eat(x) || bad()
  function atom() {
    if (eat('-')) return vec(atom(), 0, (x) => -x)
    if (eat('+')) return atom()
    if (eat('(')) {
      let v = expr()
      need(')')
      return v
    }
    let t = take()
    if (!t) bad()
    if (t[0] === '"') return t.slice(1, -1)
    if (!isNaN(t)) return +t
    if (eat('(')) {
      let args = []
      do {
        args.push(expr())
      } while (eat(','))
      need(')')
      return note(t + '(' + args.map(show).join('; ') + ')', call(t, args))
    }
    if (!Object.hasOwn(g, t)) bad()
    if (!eat(':')) return note(t, g[t])
    let to = take()
    if (!Object.hasOwn(g, to)) bad()
    let a = []
    for (let j = +t.slice(1); j <= +to.slice(1); j++) {
      let r = []
      for (let h = t.charCodeAt(0); h <= to.charCodeAt(0); h++) r.push(g[String.fromCharCode(h) + j] ?? '')
      a.push(r)
    }
    return note(t + ':' + to, a)
  }
  const prec = { '=': 1, '<>': 1, '>': 1, '<': 1, '>=': 1, '<=': 1, '+': 2, '-': 2, '*': 3, '/': 3, '^': 4 }
  function expr(p = 0) {
    let a = atom()
    if (eat('%')) a /= 100
    while (prec[peek()] > p) {
      let o = take(),
        b = expr(prec[o])
      a = note(
        show(a) + ' ' + o + ' ' + show(b),
        vec(a, b, (x, y) =>
          o === '+'
            ? +x + +y
            : o === '-'
              ? x - y
              : o === '*'
                ? x * y
                : o === '/'
                  ? x / y
                  : o === '^'
                    ? x ** y
                    : cmp(x, y, o),
        ),
      )
    }
    return a
  }
  let v = expr()
  if (i !== tokens.length || Array.isArray(v) || !Number.isFinite(+v)) bad()
  return +(+v).toFixed(7)
}
export function lab(l) {
  const a = l.lab || labs[l.id - 1]
  if (!a)
    return {
      questionOnly: true,
      ask: l.q,
      why: l.tip,
      work: l.tip,
      challenge: 'Mustaqil misol tuzing.',
      cols: [],
      grid: {},
      fx: '',
      n: l.n,
    }
  return { ...a, n: calc(a.fx, a.grid) }
}
export function variants(a) {
  let out = []
  for (const [k, v] of Object.entries(a.grid)) {
    if (k.endsWith('1') || v === '' || ['A1', 'B1', 'C1', 'D1'].includes(k)) continue
    let options =
      typeof v === 'number'
        ? [v + 1, v + 3, v === 0 ? 1 : 0]
        : [
            v + 'X',
            ...Object.values(a.grid)
              .filter((s) => typeof s === 'string' && s !== v)
              .slice(-4),
          ]
    for (let x of options) {
      try {
        let g = { ...a.grid, [k]: x },
          n = calc(a.fx, g)
        if (n !== a.n && Math.abs(n) < 1e8) {
          out.push({ ...a, grid: g, n, change: k })
          break
        }
      } catch {}
    }
  }
  return out
}
// Compare against the reference on changed inputs, including changes that
// leave the result unchanged. Keep these probes separate from visible exercises.
export function probes(a) {
  const out=[], keys=Object.keys(a.grid).filter(k=>!/^[A-D]1$/.test(k))
  const seen=new Set(), targets=(a.fx.match(/(?<![A-Z0-9.])\d+(?:\.\d+)?/gi)||[]).map(Number)
  const tryGrid=delta=>{
    const grid={...a.grid,...delta},key=JSON.stringify(grid)
    if(seen.has(key))return
    seen.add(key)
    try {
      let n=calc(a.fx,grid)
      if(Math.abs(n-a.n)>1e-5)out.push({grid,n})
    }catch{}
  }
  for(const delta of a.probe||[])tryGrid(delta)
  for(const b of variants(a))tryGrid({[b.change]:b.grid[b.change]})
  for(const k of keys){
    if(out.length>=4)break
    let v=a.grid[k]
    let choices=typeof v==='number'?[0,1,-1,100,10000,'',v*2,1234567,12345678,...targets]:
      [v+'X','Aziza Abdullayeva','Temurbek Karimjonov',v.slice(1),'','8271-UZS','PAY-0284','UZ-719-B','X;Y;Z','A','071302','Naqd',7,...keys.map(x=>a.grid[x])]
    for(const x of new Set(choices)){
      if(x!==v)tryGrid({[k]:x})
      if(out.length>=4)break
    }
  }
  if(out.length<2)for(let i=1;i<keys.length && out.length<2;i++){
    const k=keys[i], first=keys[0]
    tryGrid({[first]:a.grid[k],[k]:a.grid[first]})
  }
  if(out.length<2)for(const x of [0,1,10,'',1000,'A',-1]){
    tryGrid(Object.fromEntries(keys.map(k=>[k,x])))
    if(out.length>=2)break
  }
  if(out.length<2 && out.length){
    for(const k of keys){
      const n=out[0].grid[k]
      tryGrid({...out[0].grid,[k]:typeof n==='number'?n+1:'X'})
      if(out.length>=2)break
    }
  }
  // Binary AND only has one positive input. Also verify the one-sided cases.
  if (/AND\(A2=1,B2=1\)/.test(a.fx)) {
    for(const [A2,B2] of [[1,0],[0,1],[0,0]]){
      const grid={...a.grid,A2,B2}
      out.push({grid,n:calc(a.fx,grid)})
    }
  }
  if (/COUNT\(A2:A7\)/.test(a.fx)) {
    const grid={...a.grid,A3:'Matn',A6:0}
    out.push({grid,n:calc(a.fx,grid)})
  }
  return out
}
export function inspect(a, f) {
  if (!f || !/[A-Z]\$?\d/i.test(f)) return 'Katak manzillarini ishlating.'
  try {
    if (Math.abs(calc(f, a.grid) - a.n) > 0.00001)
      return 'Natija mos kelmadi. Oraliq va amal tartibini tekshiring.'
    const norm=x=>eng(x).replace(/"[^"]*"|[=\s$]/g,(v,i)=>v.startsWith('"') || (v==='=' && i>0)?v:'')
    if(norm(f.trim())===norm(a.fx))return ''
    const samples=probes(a)
    if(!samples.length) return 'Jadvaldagi qiymatlarni ishlating. Namunadagi hisoblash usulini sinab ko‘ring.'
    for (let b of samples)
      if (Math.abs(calc(f, b.grid) - b.n) > 0.00001)
        return 'Manba o‘zgarganda natija mos kelmadi. Sonlarni formula ichiga yozmang.'
    return ''
  } catch (e) {
    return e.message
  }
}

export function trace(a) {
  let out = []
  calc(a.fx, a.grid, out)
  return out
}

// SPDX-License-Identifier: MIT
// A small, dependency-free translator for the course's EN/RU formula subset.
// Decimal and argument separators follow en-US and ru-RU conventions.
const names =
  'СУММЕСЛИМН SUMIFS СЧЁТЕСЛИМН COUNTIFS СУММЕСЛИ SUMIF СЧЁТЕСЛИ COUNTIF СУММПРОИЗВ SUMPRODUCT СУММ SUM СРЗНАЧЕСЛИ AVERAGEIF СРЗНАЧ AVERAGE ВПР VLOOKUP ГПР HLOOKUP ПОИСКПОЗ MATCH ИНДЕКС INDEX ЕСЛИОШИБКА IFERROR ЕСЛИ IF ИЛИ OR И AND ОКРУГЛ ROUND ОКРУГЛВВЕРХ ROUNDUP МИН MIN МАКС MAX ЦЕЛОЕ INT ОСТАТ MOD ПРОМЕЖУТОЧНЫЕ.ИТОГИ SUBTOTAL НАИБОЛЬШИЙ LARGE РАНГ RANK РАНГ.РВ RANK.EQ ВЫБОР CHOOSE ДЛСТР LEN ЗНАЧЕН VALUE ЛЕВСИМВ LEFT ПРАВСИМВ RIGHT ПСТР MID СЖПРОБЕЛЫ TRIM ДАТА DATE ДЕНЬ DAY КОНМЕСЯЦА EOMONTH ЧИСТРАБДНИ NETWORKDAYS СЧЁТЗ COUNTA СЧЁТ COUNT ТЕКСТ TEXT ЧПС NPV ПОДСТАВИТЬ SUBSTITUTE'.split(
    ' ',
  )
export const pairs = Object.freeze(
  Array.from({ length: names.length / 2 }, (_, i) => Object.freeze(names.slice(2 * i, 2 * i + 2))),
)
const bool = [
  ['ИСТИНА', 'TRUE'],
  ['ЛОЖЬ', 'FALSE'],
]
const problem = (code, detail = '') => {
  throw Object.assign(new SyntaxError(code), { code, detail })
}
export function translate(input, from = 'en') {
  if (!['en', 'ru'].includes(from)) problem('locale')
  if (typeof input !== 'string' || input.length > 2048) problem('length')
  const text = input.trim()
  if (!text.startsWith('=') || !text.slice(1).trim()) problem('start')
  const src = from === 'ru' ? 0 : 1
  const decimal = src ? '.' : ',',
    arg = src ? ',' : ';'
  let out = '=',
    depth = 0,
    i = 1
  while (i < text.length) {
    const ch = text[i],
      tail = text.slice(i)
    if (ch === '"' || ch === "'") {
      const quoted = tail.match(ch === '"' ? /^"(?:[^"]|"")*"/ : /^'(?:[^']|'')*'/)
      if (!quoted) problem('quote')
      out += quoted[0]
      i += quoted[0].length
      continue
    }
    if (ch === '[' || ch === ']' || ch === '{' || ch === '}') problem('unsupported')
    const id = tail.match(/^[\p{L}_][\p{L}\p{N}_.]*/u)?.[0]
    if (id) {
      i += id.length
      const key = id.toUpperCase()
      const isCall = /^\s*\(/.test(text.slice(i))
      const row = (isCall ? [...pairs, ...bool] : bool).find((p) => p[src] === key)
      if (isCall && !row) problem('function', id)
      out += row ? row[1 - src] : id
      continue
    }
    if (ch === '(') depth++
    if (ch === ')' && --depth < 0) problem('bracket')
    if (ch === arg) out += src ? ';' : ','
    else if (ch === decimal && /\d/.test(text[i + 1] || '')) out += src ? ',' : '.'
    else if ('.,;'.includes(ch)) problem('separator')
    else out += ch
    i++
  }
  if (depth !== 0) problem('bracket')
  return out
}

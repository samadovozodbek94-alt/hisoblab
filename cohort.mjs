// SPDX-License-Identifier: MIT
// Reports never include names, free text, account keys, answers or exact activity dates.
const tag = 'HisobLab/class/1'
const validCode = (s) => typeof s === 'string' && /^[A-Z0-9-]{2,16}$/.test(s)
const inRange = (n, min, max) => Number.isInteger(n) && n >= min && n <= max
const assert = (v) => {
  if (!v) throw new Error('Invalid classroom record')
}
export function assignment(group, first, last) {
  assert(validCode(group) && inRange(first, 1, 180) && inRange(last, first, 180))
  return { tag, group, first, last }
}
export function makeReport(db, a, alias, today) {
  const task = assignment(a.group, a.first, a.last)
  assert(validCode(alias))
  const offset = (d) =>
    Math.round((Date.parse(today + 'T00:00Z') - Date.parse(d + 'T00:00Z')) / 86400000)
  const recent = Object.keys(db.days || {}).filter(
    (d) => db.days[d] > 0 && offset(d) >= 0 && offset(d) < 30,
  )
  const passed = Array.from({ length: a.last - a.first + 1 }, (_, i) => i + a.first).filter(
    (id) => db.scores?.[id] >= 80,
  ).length
  return {
    ...task,
    alias,
    asOf: today,
    passed,
    activeDays: recent.length,
    today: recent.includes(today),
    practice: (db.history || []).filter(
      (r) => r.kind === 'practice' && r.id >= a.first && r.id <= a.last,
    ).length,
  }
}
export function summarize(reports, a, today) {
  assignment(a.group, a.first, a.last)
  const group = new Map()
  for (const r of reports) {
    assert(
      r?.tag === tag &&
        r.group === a.group &&
        r.first === a.first &&
        r.last === a.last &&
        r.asOf === today &&
        validCode(r.alias),
    )
    assert(
      inRange(r.passed, 0, a.last - a.first + 1) &&
        inRange(r.practice, 0, 300) &&
        inRange(r.activeDays, 0, 30) &&
        typeof r.today === 'boolean' &&
        (!r.today || r.activeDays > 0),
    )
    assert(!group.has(r.alias))
    group.set(r.alias, r)
  }
  const rows = [...group.values()]
  return {
    profiles: rows.length,
    daily: rows.filter((r) => r.today).length,
    monthly: rows.filter((r) => r.activeDays > 0).length,
    returning: rows.filter((r) => r.activeDays > 1).length,
    passed: rows.reduce((n, r) => n + r.passed, 0),
    practice: rows.reduce((n, r) => n + r.practice, 0),
  }
}

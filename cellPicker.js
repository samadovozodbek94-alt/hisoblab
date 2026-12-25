import { useLayoutEffect, useRef, useState } from 'react'
import { cycleRef } from './custom.js'

import { builtIn } from './extensions.js'
export const pilotLesson = builtIn

// The practice grids have at most four columns. Row 10 must sort after row 9.
export function cellRange(a, b) {
  if (a === b) return a
  const [left, right] = [a[0], b[0]].sort()
  const rows = [+a.slice(1), +b.slice(1)]
  return left + Math.min(...rows) + ':' + right + Math.max(...rows)
}

export function insertReference(value, start, end, address, previous) {
  if (!value.trim()) {
    value = '='
    start = end = 1
  } else if (!value.trimStart().startsWith('=')) return null
  if (start === end && previous?.value === value && previous.end === start) start = previous.start
  const head = value.slice(0, start) || '='
  return {
    value: head + address + value.slice(end),
    start: head.length,
    end: head.length + address.length,
  }
}

export function markedCells(formula, address) {
  const col = address[0], row = +address.slice(1)
  const text = formula.toUpperCase().replaceAll('$', '').replace(/"[^"]*("|$)/g, ' ')
  let color = 0
  for (const match of text.matchAll(/\b([A-D])(\d+)(?:\s*:\s*([A-D])(\d+))?\b/g)) {
    const [, left, top, right = left, bottom = top] = match
    if (col >= (left < right ? left : right) && col <= (left > right ? left : right) &&
        row >= Math.min(+top, +bottom) && row <= Math.max(+top, +bottom)) return color % 4
    color++
  }
}

export function useCellPicker(enabled, value, write) {
  const input = useRef(null)
  const drag = useRef(null)
  const previous = useRef(null)
  const caret = useRef(null)
  const [preview, setPreview] = useState(null)
  const [editing, setEditing] = useState(false)
  const formula = value.trimStart().startsWith('=')
  const active = enabled && (formula || !value.trim())
  const shown = preview?.value ?? value

  useLayoutEffect(() => {
    if (caret.current == null || !input.current) return
    const el = input.current
    el.focus({ preventScroll: true })
    el.setSelectionRange(caret.current, caret.current)
    caret.current = null
  })
  function reset() {
    previous.current = null
    drag.current = null
    setPreview(null)
  }
  function commit(next) {
    if (!next) return
    drag.current = null
    previous.current = next
    caret.current = next.end
    setPreview(null)
    write(next.value)
    // The same reference can be picked twice without changing React state.
    if (value === next.value) {
      input.current.focus({ preventScroll: true })
      input.current.setSelectionRange(next.end, next.end)
      caret.current = null
    }
  }
  function start(e, address) {
    if (e.button !== 0 || !e.isPrimary || drag.current) return
    const el = input.current
    if (!el) return
    e.preventDefault()
    const { selectionStart: from, selectionEnd: to } = el
    const next = insertReference(value, from, to, address, previous.current)
    if (!next) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, address, last: address, from, to, next }
    setPreview(next)
  }
  function move(e) {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-ref-cell]')
    if (!hit || hit.closest('[data-ref-grid]') !== e.currentTarget.closest('[data-ref-grid]')) return
    const address = hit.dataset.refCell
    if (d.last === address) return
    d.last = address
    d.next = insertReference(value, d.from, d.to, cellRange(d.address, address), previous.current)
    setPreview(d.next)
  }
  function finish(e) {
    if (e.pointerId !== drag.current?.id) return
    move(e)
    commit(drag.current.next)
  }
  function cancel(e) {
    if (e.pointerId === drag.current?.id) reset()
  }
  function cell(address, editable = false) {
    if (!enabled || !address) return {}
    const picking = active && (!editable || (editing && formula))
    return {
      'data-ref-cell': address,
      'data-ref-color': formula || preview ? markedCells(shown, address) : undefined,
      ...(picking ? {
        'data-pick': '',
        title: address,
        tabIndex: editable ? undefined : 0,
        onPointerDown: e => start(e, address),
        onPointerMove: move,
        onPointerUp: finish,
        onPointerCancel: cancel,
        onLostPointerCapture: cancel,
        onKeyDown: e => {
          if (editable || (e.key !== 'Enter' && e.key !== ' ')) return
          e.preventDefault()
          const el = input.current
          commit(insertReference(value, el.selectionStart, el.selectionEnd, address, previous.current))
        },
      } : {}),
    }
  }
  const field = enabled ? {
    ref: input,
    value: shown,
    spellCheck: false,
    autoComplete: 'off',
    autoCapitalize: 'none',
    onFocus: () => setEditing(true),
    onBlur: () => setEditing(false),
    onClick: () => { previous.current = null },
    onChange: e => {
      reset()
      write(e.target.value)
    },
    onKeyDown: e => {
      if (e.key === 'Escape' && drag.current) {
        e.preventDefault()
        reset()
      }
      if (e.key === 'F4') {
        e.preventDefault()
        const [next, pos] = cycleRef(value, e.currentTarget.selectionEnd)
        if (next !== value) {
          reset()
          caret.current = pos
          write(next)
        }
      }
    },
  } : {}
  return { field, cell, input, reset, pickingNumbers: editing && formula, preview: preview?.value.slice(preview.start, preview.end) }
}

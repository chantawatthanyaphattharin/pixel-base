import type { VisualStatus } from './character'

const KEY = 'pixelbase.personalizado.apelidos.v1'
let memory: Record<string, string> = {}
try {
  const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || '{}')
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    for (const [id, value] of Object.entries(parsed)) if (typeof value === 'string') memory[id] = value
  }
} catch { /* storage unavailable: keep the name in memory */ }

export function nickname(id: string): string { return memory[id] ?? '' }
export function saveNickname(id: string, value: string): boolean {
  const clean = value.trim().replace(/\s+/g, ' ').slice(0, 32)
  if (clean) memory[id] = clean
  else delete memory[id]
  try { localStorage.setItem(KEY, JSON.stringify(memory)); return true } catch { return false }
}
export function matchesFilter(status: VisualStatus, query: string, text: string, mode: string): boolean {
  if (mode === 'ativos' && !['working', 'thinking', 'waiting', 'blocked'].includes(status)) return false
  if (mode === 'atencao' && !['waiting', 'blocked'].includes(status)) return false
  if (mode === 'trabalhando' && !['working', 'thinking'].includes(status)) return false
  return text.toLocaleLowerCase('pt-BR').includes(query.trim().toLocaleLowerCase('pt-BR'))
}
export function pixelLabel(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9 -]/g, '').slice(0, 12) || 'AGENT'
}

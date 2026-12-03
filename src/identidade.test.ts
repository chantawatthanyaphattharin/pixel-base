import { assert, test } from 'orca/testing'
import { matchesFilter, nickname, pixelLabel, saveNickname } from './identidade'

test('nicknames are scoped to the reported agent identity and can be removed', () => {
  saveNickname('terminal-1', '  Alice   BPMN  ')
  assert.equal(nickname('terminal-1'), 'Alice BPMN')
  assert.equal(nickname('terminal-2'), '')
  saveNickname('terminal-1', '')
  assert.equal(nickname('terminal-1'), '')
})

test('search and state filters exclude idle agents when active is selected', () => {
  assert.equal(matchesFilter('working', 'bpmn', 'Codex Projeto BPMN', 'ativos'), true)
  assert.equal(matchesFilter('idle', 'bpmn', 'Codex Projeto BPMN', 'ativos'), false)
  assert.equal(matchesFilter('waiting', '', 'Codex', 'atencao'), true)
  assert.equal(matchesFilter('blocked', '', 'Codex', 'atencao'), true)
  assert.equal(matchesFilter('working', '', 'Codex', 'atencao'), false)
  assert.equal(matchesFilter('working', 'outro', 'Codex Projeto BPMN', 'todos'), false)
})

test('pixel labels transliterate accented letters and limit length', () => {
  assert.equal(pixelLabel('João Árvore'), 'JOAO ARVORE')
  assert.equal(pixelLabel('nome muito comprido'), 'NOME MUITO C')
})

// Run from the repository root with node scripts/check-pilot.mjs.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'

const root = 'docs/contenues/'
const read = path => readFileSync(root + path)
const { mini_lecons: lessons, defis: challenges } = JSON.parse(read('Classeur_contenus_pilote.json'))
const manifest = JSON.parse(read('medias.json'))
const contract = read('contrat-import-contenus-v1.md').toString()
const ids = new Set()
const media = new Set()

function checkRows(rows, id, rank) {
  assert.deepEqual(rows.map(row => row[rank]), [1, 2, 3, 4, 5], rows[0]?.[id] ?? 'Groupe absent')
  for (const row of rows) {
    const key = row[id]
    assert(key && !ids.has(key), key)
    ids.add(key)
    for (const path of row['Références média'].split('|').filter(Boolean)) media.add(path.trim())
  }
}

const notions = new Set(lessons.map(l => l.Notion))
assert.equal(notions.size, 8)
assert.equal(challenges.length, 200)
for (const notion of notions) {
  const group = lessons.filter(l => l.Notion === notion)
  checkRows(group, 'ID leçon', 'N° leçon')
  for (const lesson of group) {
    const key = lesson['ID leçon']
    assert(contract.includes('| ' + notion + ' | ' + lesson.Branche + ' |'), key)
    const words = [lesson['Rappel utile'], lesson['Piste de démarche']].join(' ').trim().split(/\s+/)
    assert(words.length >= 30 && words.length <= 100, key)
    const items = challenges.filter(q => q['ID leçon'] === key)
    checkRows(items, 'ID défi', 'N° défi')
    for (const q of items) {
      const id = q['ID défi']
      assert(q.Notion === notion && q.Branche === lesson.Branche, id)
      assert(q.Question && q.Explication && q['Réponse attendue'], id)
      const choices = [q['Choix A'], q['Choix B'], q['Choix C']]
      const accepted = q['Formes acceptées (texte)']
      const refused = q['Formes refusées (texte)']
      if (q['Type de réponse'] === 'Choix multiple') {
        assert(choices.every(Boolean) && new Set(choices).size === 3, id)
        assert(/^[ABC]$/.test(q['Réponse attendue']) && !accepted && !refused, id)
      } else {
        assert.equal(q['Type de réponse'], 'Texte', id)
        assert(!choices.some(Boolean) && accepted && refused, id)
        const forms = accepted.split('|').map(x => x.trim())
        assert(forms.includes(q['Réponse attendue']), id)
        assert(!refused.split('|').some(x => forms.includes(x.trim())), id)
      }
    }
  }
}
assert.deepEqual(media, new Set(readdirSync(root + 'images').map(name => 'images/' + name)))
assert.deepEqual(media, new Set(manifest.map(item => item.path)))
for (const { path, sha256 } of manifest) {
  assert.equal(createHash('sha256').update(read(path)).digest('hex'), sha256, path)
}
console.log(notions.size, 'notions,', lessons.length, 'mini-leçons,', challenges.length, 'défis,', media.size, 'médias vérifiés.')

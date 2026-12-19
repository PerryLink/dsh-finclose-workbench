import assert from 'node:assert/strict'
import test from 'node:test'
import { apply, loadSkills, parseSkill } from '../index.js'

test('loads the finance-close skill', () => {
  const skills = loadSkills()
  assert.deepEqual(skills.map(skill => skill.name), ['finance-close'])
  const [skill] = skills
  assert.ok(skill.description.length > 20)
  assert.ok(skill.whenToUse.length > 10)
  assert.match(skill.content, /未运行/u)
  assert.ok(skill.content.includes('不记账'))
  assert.ok(skill.content.includes('fin_statement_check'))
})

test('rejects malformed frontmatter', () => {
  assert.throws(() => parseSkill('no frontmatter', '/x'), /frontmatter/u)
  assert.throws(() => parseSkill('---\nname: Bad_Name\ndescription: x\n---\nbody', '/x'), /skill name/u)
  assert.throws(() => parseSkill('---\nname: dup\nname: dup\ndescription: x\n---\nbody', '/x'), /duplicate/u)
  assert.throws(() => parseSkill('---\nname: bad\nnot a pair\ndescription: x\n---\nbody', '/x'), /key: value/u)
})

test('registers the skill and honours enabled', () => {
  const registered = []
  const ctx = {
    get: name => name === 'skills'
      ? { register: skill => { registered.push(skill); return () => {} } }
      : undefined,
    effect: fn => fn(),
  }
  apply(ctx, {})
  assert.equal(registered.length, 1)
  assert.equal(registered[0].name, 'finance-close')
  assert.equal(registered[0].metadata.provider, 'dsh-finclose-workbench')

  registered.length = 0
  apply(ctx, { enabled: false })
  assert.equal(registered.length, 0)
})

test('registers the /fin-close discovery command', () => {
  const commands = []
  const ctx = {
    get: name => name === 'skills'
      ? { register: () => () => {} }
      : name === 'commands'
        ? { register: command => { commands.push(command); return () => {} } }
        : undefined,
    effect: fn => fn(),
  }
  apply(ctx, {})
  assert.deepEqual(commands.map(command => command.name), ['fin-close'])
  const sent = []
  const result = commands[0].handler({ agent: { steer: message => sent.push(message) }, rawInput: '2026 年 11 月' })
  assert.equal(result.kind, 'success')
  assert.match(result.text, /已交给/u)
  assert.equal(sent.length, 1)
  assert.match(sent[0].content[0].text, /finance-close/u)
  assert.match(sent[0].content[0].text, /2026 年 11 月/u)
})

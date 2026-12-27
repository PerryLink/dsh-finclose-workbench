import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { VERSION, apply, loadSkills, parseSkill } from '../index.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))
const EXPECTED_SKILLS = ['finance-close']

test('package metadata stays publishable and consistent', () => {
  assert.equal(pkg.name, 'dsh-finclose-workbench')
  assert.equal(pkg.version, VERSION)
  assert.equal(pkg.license, 'Apache-2.0')
  assert.equal(pkg.type, 'module')
  assert.equal(pkg.publishConfig?.access, 'public')
  assert.equal(pkg.dsh?.manifestVersion, 1)
  assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml')
  assert.ok(existsSync(path.join(root, 'cordis.patch.yml')))
  assert.ok(existsSync(path.join(root, 'LICENSE')))
  assert.equal(pkg.engines?.node, '>=24.9.0 <25 || >=26.13.1')
  assert.equal(pkg.engines?.dsh, '>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0')
  for (const file of [
    'index.js', 'skills', 'samples', 'scripts', 'cordis.patch.yml',
    'README.md', 'README-en.md', 'CHANGELOG.md', 'LICENSE',
  ]) {
    assert.ok(pkg.files?.includes(file), `package files must include ${file}`)
  }
})

test('bundled skills have valid frontmatter and match their directory', () => {
  const skills = loadSkills()
  assert.deepEqual(skills.map(skill => skill.name).sort(), [...EXPECTED_SKILLS].sort())
  for (const skill of skills) {
    assert.match(skill.name, /^[a-z][a-z0-9-]*$/u)
    assert.ok(skill.description.length > 20, `${skill.name} needs a useful description`)
    assert.ok((skill.whenToUse ?? '').length > 10, `${skill.name} needs whenToUse`)
    assert.equal(skill.path, path.join(root, 'skills', skill.name, 'SKILL.md'))
    const raw = readFileSync(skill.path, 'utf8')
    assert.ok(!raw.startsWith('\ufeff'), `${skill.name} must not start with a BOM`)
    assert.ok(!raw.includes('\r'), `${skill.name} must use LF line endings`)
    assert.ok(skill.content.trim().length > 100, `${skill.name} needs a substantive body`)
  }
})

test('frontmatter parser accepts CRLF, comments and quoted values', () => {
  const skill = parseSkill(
    '---\r\n# comment\r\nname: "edge-case"\r\ndescription: \'Quoted description\'\r\nwhenToUse: "A quoted trigger"\r\n---\r\n\r\nBody line.\r\n',
    '/tmp/edge',
  )
  assert.equal(skill.name, 'edge-case')
  assert.equal(skill.description, 'Quoted description')
  assert.equal(skill.whenToUse, 'A quoted trigger')
  assert.equal(skill.content, 'Body line.\n')
  assert.equal(parseSkill('---\nname: plain\ndescription: d\n---\nbody', '/x').whenToUse, undefined)
})

test('frontmatter parser rejects unterminated, incomplete and empty sections', () => {
  assert.throws(() => parseSkill('---\nname: x\ndescription: d\n', '/x'), /not terminated/u)
  assert.throws(() => parseSkill('---\nname: x\n---\nbody', '/x'), /description is required/u)
  assert.throws(() => parseSkill('---\nname: x\ndescription: d\n---\n', '/x'), /body is empty/u)
  assert.throws(() => parseSkill('---\nname: 1bad\ndescription: d\n---\nbody', '/x'), /skill name/u)
})

test('loadSkills sorts skills and ignores entries without SKILL.md', () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'dsh-finclose-skills-'))
  try {
    mkdirSync(path.join(directory, 'b-skill'))
    mkdirSync(path.join(directory, 'a-skill'))
    mkdirSync(path.join(directory, 'not-a-skill'))
    writeFileSync(path.join(directory, 'a-skill', 'SKILL.md'), '---\nname: a-skill\ndescription: Description A\n---\nBody A')
    writeFileSync(path.join(directory, 'b-skill', 'SKILL.md'), '---\nname: b-skill\ndescription: Description B\n---\nBody B')
    writeFileSync(path.join(directory, 'loose.txt'), 'x')
    assert.deepEqual(loadSkills(directory).map(skill => skill.name), ['a-skill', 'b-skill'])
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

test('apply registers every skill with provider/version metadata and labels effects', () => {
  const labels = []
  const registered = []
  const ctx = {
    get: name => name === 'skills'
      ? { register: skill => { registered.push(skill); return () => {} } }
      : name === 'commands'
        ? { register: () => () => {} }
        : undefined,
    effect: (fn, label) => {
      labels.push(label)
      return fn()
    },
  }
  apply(ctx, {})
  const skills = loadSkills()
  assert.deepEqual(registered.map(skill => skill.name).sort(), skills.map(skill => skill.name).sort())
  for (const skill of registered) {
    assert.equal(skill.metadata.provider, 'dsh-finclose-workbench')
    assert.equal(skill.metadata.version, pkg.version)
    assert.ok(skill.content.trim().length > 100)
  }
  assert.ok(labels.includes('dsh-finclose-workbench: finance-close'))
  assert.ok(labels.includes('dsh-finclose-workbench: /fin-close'))
})

test('command handler trims input and falls back without steering', () => {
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
  assert.equal(commands.length, 1)
  const [command] = commands
  assert.equal(command.name, 'fin-close')
  const result = command.handler({ rawInput: '  ' })
  assert.equal(result.kind, 'success')
  assert.match(result.text, /请直接对助手说/u)
  assert.match(result.text, /请使用 finance-close 技能处理本次月结任务/u)
  assert.doesNotThrow(() => command.handler({ agent: { steer: () => {} }, rawInput: '2026 年 11 月' }))
})

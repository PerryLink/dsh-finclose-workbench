/**
 * dsh-finclose-workbench — one finance-close skill for DeepSeek Harness.
 *
 * The package only registers a skill. The actual work is done by the existing
 * finance tools; this package adds no tools, storage, network access or model
 * calls.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const PROVIDER = 'dsh-finclose-workbench'
const VERSION = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')).version
const COMMANDS = [{
  name: 'fin-close',
  description: 'Show the finance-close entry and how to start a month-end close task',
  hint: '[task]',
  skill: 'finance-close',
}]

function startWorkbench(agent, prompt) {
  if (typeof agent?.steer !== 'function') return false
  agent.steer(Object.freeze({
    id: randomUUID(),
    role: 'user',
    content: Object.freeze([Object.freeze({ type: 'text', text: prompt })]),
    source: Object.freeze({ kind: 'user' }),
  }))
  return true
}

export const name = 'finclose-workbench'
export const inject = ['skills']

function stripQuotes(value) {
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1).replace(/\\(["\\nrt])/gu, (_match, escaped) => ({
      n: '\n',
      r: '\r',
      t: '\t',
      '"': '"',
      '\\': '\\',
    })[escaped] ?? escaped)
  }
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/gu, "'")
  }
  return value
}

function frontmatterOf(input) {
  const text = input.replace(/\r\n?/gu, '\n')
  if (!text.startsWith('---\n')) throw new Error('skill is missing YAML frontmatter')
  const end = text.indexOf('\n---', 4)
  if (end === -1) throw new Error('skill frontmatter is not terminated')
  const fields = {}
  const lines = text.slice(4, end).split('\n')
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index]
    if (line.trim() === '' || line.trimStart().startsWith('#')) continue
    const match = /^([A-Za-z][A-Za-z0-9_-]*):(?:\s*(.*))?$/u.exec(line)
    if (match === null) throw new Error(`frontmatter line ${index + 1} is not a key: value pair`)
    const key = match[1]
    if (fields[key] !== undefined) throw new Error(`duplicate frontmatter field "${key}"`)
    fields[key] = stripQuotes((match[2] ?? '').trim())
  }
  return { fields, body: text.slice(end + 4).replace(/^\s*\n/u, '') }
}

export function parseSkill(text, file) {
  const { fields, body } = frontmatterOf(text)
  const skillName = fields.name ?? ''
  const description = fields.description ?? ''
  if (!/^[a-z][a-z0-9-]*$/u.test(skillName)) throw new Error(`${file}: invalid or missing skill name`)
  if (description === '') throw new Error(`${file}: description is required`)
  if (body.trim() === '') throw new Error(`${file}: body is empty`)
  return {
    name: skillName,
    description,
    content: body,
    path: file,
    ...(fields.whenToUse === undefined ? {} : { whenToUse: fields.whenToUse }),
  }
}

export function loadSkills(directory) {
  const root = directory ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'skills')
  const skills = []
  for (const entry of readdirSync(root).sort()) {
    const file = path.join(root, entry, 'SKILL.md')
    try {
      if (!statSync(file).isFile()) continue
    } catch {
      continue
    }
    skills.push(parseSkill(readFileSync(file, 'utf8'), file))
  }
  return skills
}

export function apply(ctx, config) {
  if (ctx?.fiber?.isDisposed || ctx?.fiber?.signal?.aborted) return
  if (config?.enabled === false) return
  const registry = ctx.get('skills')
  if (registry === undefined) return
  for (const skill of loadSkills()) {
    ctx.effect(() => registry.register({
      name: skill.name,
      description: skill.description,
      content: skill.content,
      path: skill.path,
      ...(skill.whenToUse === undefined ? {} : { whenToUse: skill.whenToUse }),
      metadata: { provider: PROVIDER, version: VERSION },
    }), `${PROVIDER}: ${skill.name}`)
  }
  const mountCommands = (cmdCtx, commands) => {
    if (commands === undefined) return
    for (const command of COMMANDS) {
      cmdCtx.effect(() => commands.register({
        name: command.name,
        description: command.description,
        input: { hint: command.hint },
        handler: ({ agent, rawInput }) => {
          const task = rawInput.trim()
          const suffix = task === '' ? '本次月结任务。' : `本次月结任务：${task}`
          const prompt = `请使用 ${command.skill} 技能处理${suffix}`
          return startWorkbench(agent, prompt)
            ? { kind: 'success', text: `已交给 ${command.skill} 技能。` }
            : { kind: 'success', text: `请直接对助手说：${prompt}` }
        },
      }), `${PROVIDER}: /${command.name}`)
    }
  }
  if (typeof ctx.inject === 'function') {
    ctx.inject(['commands'], (cmdCtx) => {
      if (cmdCtx?.fiber?.isDisposed || cmdCtx?.fiber?.signal?.aborted) return
      mountCommands(cmdCtx, cmdCtx.get?.('commands') ?? cmdCtx.commands)
    })
  } else {
    mountCommands(ctx, ctx.get('commands'))
  }
}

export { VERSION }

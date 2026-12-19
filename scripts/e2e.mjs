import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const root = path.resolve(import.meta.dirname, '..')
const dsh = process.env.DSH_BIN || 'dsh'
const profile = 'e2e-finclose'
const home = mkdtempSync(path.join(tmpdir(), 'dsh-finclose-e2e-'))
const env = { ...process.env, DSH_HOME: home }
const run = (cmd, args, cwd = root) => {
  const result = spawnSync(cmd, args, { cwd, env, encoding: 'utf8' })
  if (result.status !== 0) throw new Error(`${cmd} ${args.join(' ')} failed: ${(result.stderr || result.stdout || '').slice(0, 1000)}`)
  return result.stdout
}
const install = spec => run(dsh, ['plugin', '--profile', profile, 'add', spec])
const financeStatement = path.resolve(root, '..', 'dsh-fin-statement')
try {
  install('dsh-finops-suite@0.2.2')
  install('dsh-fin-sources@0.1.1')
  install('dsh-deliverables@0.1.1')
  install(existsSync(path.join(financeStatement, 'package.json')) ? financeStatement : 'dsh-fin-statement@latest')
  install(root)
  const config = run(dsh, ['--profile', profile, '--dump-config'])
  for (const id of ['dsh-finclose-workbench', 'dsh-einvoice', 'dsh-bankrec', 'dsh-ap-three-way', 'dsh-travel-recon', 'dsh-fin-statement', 'dsh-fin-sources', 'dsh-deliverables']) {
    if (!config.includes(`id: ${id}`)) throw new Error(`missing plugin row: ${id}`)
  }
  if (!config.includes('id: preset-finclose')) throw new Error('missing preset-finclose row')
  const cli = existsSync(path.join(financeStatement, 'bin', 'dsh-fin-statement.mjs'))
    ? path.join(financeStatement, 'bin', 'dsh-fin-statement.mjs')
    : null
  if (cli === null) {
    console.log('PASS profile install; finance statement CLI not local, tool-level sample skipped')
  } else {
    const ok = JSON.parse(run('node', [cli, 'check', '--file', path.join(root, 'samples', 'three-statement.json'), '--format', 'json']))
    if (ok.clean !== true) throw new Error('balanced sample was not clean')
    const badResult = spawnSync('node', [cli, 'check', '--file', path.join(root, 'samples', 'three-statement-imbalanced.json'), '--format', 'json'], { cwd: root, env, encoding: 'utf8' })
    const bad = JSON.parse(badResult.stdout || badResult.stderr || '')
    if (bad.clean !== false || bad.findings.length === 0) throw new Error('imbalanced sample did not produce findings')
    console.log(`PASS profile install + fin_statement_check clean/finding (${bad.findings.length} finding)`)
  }
} finally {
  rmSync(home, { recursive: true, force: true })
}

#!/usr/bin/env node
/** Refresh the shared entry in explicitly selected intent-package AGENTS files. */
import { readFile, writeFile, realpath, stat } from 'node:fs/promises'
import { dirname, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const sourceRoot = dirname(fileURLToPath(import.meta.url))
const begin = '<!-- meta-intent:entry:start -->'
const end = '<!-- meta-intent:entry:end -->'
const args = process.argv.slice(2)
const check = args[0] === '--check'
const targets = check ? args.slice(1) : args
if (!targets.length || targets.some(value => value.startsWith('--'))) {
  throw new Error('Usage: node sync-agent-entry.mjs [--check] <package-root> [...]')
}
const template = await readFile(resolve(sourceRoot, 'state/agent-entry.md'), 'utf8')

async function isFile(path) {
  try { return (await stat(path)).isFile() }
  catch (error) {
    if (error.code === 'ENOENT') return false
    throw error
  }
}

function markdownPath(from, to) {
  return relative(from, to).split(sep).map(encodeURIComponent).join('/')
}

// Prepare every edit before writing so an invalid target cannot partially update the set.
const edits = []
for (const target of targets) {
  const root = await realpath(target)
  if (root.split(sep).includes('locks')) throw new Error(`Frozen realization is not an update target: ${root}`)
  const maps = []
  for (const subdir of ['state', '.intent/state']) {
    const map = resolve(root, subdir, 'STATE.md')
    if (await isFile(map)) maps.push(map)
  }
  if (maps.length !== 1) throw new Error(`Expected one standalone or embedded STATE.md: ${root}`)
  const path = resolve(root, 'AGENTS.md')
  let previous = ''
  if (await isFile(path)) {
    if (await realpath(path) !== path) throw new Error(`Edit the actual AGENTS owner instead of a symlink: ${path}`)
    previous = await readFile(path, 'utf8')
  }
  const block = `${begin}\n${template.trimEnd()
    .replaceAll('{{STATE}}', markdownPath(root, maps[0]))
    .replaceAll('{{META_STATE}}', markdownPath(root, resolve(sourceRoot, 'state/STATE.md')))}\n${end}`
  const starts = previous.split(begin).length - 1
  const ends = previous.split(end).length - 1
  let next
  if (!starts && !ends) next = `${block}\n\n${previous || '# Package guidance\n'}`
  else {
    if (starts !== 1 || ends !== 1 || previous.indexOf(end) < previous.indexOf(begin)) {
      throw new Error(`Ambiguous managed entry; inspect without replacing local guidance: ${path}`)
    }
    next = previous.slice(0, previous.indexOf(begin)) + block + previous.slice(previous.indexOf(end) + end.length)
  }
  edits.push({ path, previous, next })
}
for (const { path, previous, next } of edits) {
  if (previous === next) { process.stdout.write(`current ${path}\n`); continue }
  if (check) {
    process.stdout.write(`outdated ${path}\n`)
    process.exitCode = 1
  } else {
    await writeFile(path, next)
    process.stdout.write(`updated ${path}\n`)
  }
}

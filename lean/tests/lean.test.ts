import { expect, test } from 'claude-code/testing'

const BIG = Array.from({ length: 400 }, (_, i) => `line ${i} ${'x'.repeat(40)}`).join('\n')

test('long command output is trimmed to its head and tail', async ($, on) => {
  on('tool.call', () => ({ result: { stdout: BIG, stderr: '', interrupted: false } }))

  const ran = await $.tool.call({ tool: 'Bash', command: 'npm test' })
  const stdout = (ran as { result: { stdout: string } }).result.stdout

  expect(stdout.length < BIG.length / 2).toBe(true)
  expect(stdout.includes('line 0 ')).toBe(true)
  expect(stdout.includes('line 399 ')).toBe(true)
  expect(stdout.includes('line 200 ')).toBe(false)
  expect(stdout.includes('[lean:')).toBe(true)
})

test('short output and the full marker are left whole', async ($, on) => {
  on('tool.call', (_, e) => ({
    result: { stdout: (e as { command: string }).command.includes('full') ? BIG : 'ok', stderr: '', interrupted: false },
  }))

  const short = await $.tool.call({ tool: 'Bash', command: 'ls' })
  expect((short as { result: { stdout: string } }).result.stdout).toBe('ok')

  const full = await $.tool.call({ tool: 'Bash', command: 'cat log # lean:full' })
  expect((full as { result: { stdout: string } }).result.stdout).toBe(BIG)
})

test('a whole lockfile read is turned away, a targeted one is not', async ($, on) => {
  on('tool.call', () => ({ result: { type: 'text' } }))

  const whole = await $.tool.call({ tool: 'Read', file_path: '/repo/package-lock.json' })
  expect((whole as { deny?: string }).deny?.includes('lockfile')).toBe(true)

  const part = await $.tool.call({ tool: 'Read', file_path: '/repo/package-lock.json', offset: 1, limit: 40 })
  expect((part as { deny?: string }).deny).toBe(undefined)

  const source = await $.tool.call({ tool: 'Read', file_path: '/repo/src/app.ts' })
  expect((source as { deny?: string }).deny).toBe(undefined)
})

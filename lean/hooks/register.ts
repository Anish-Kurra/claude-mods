import type { Register } from 'claude-code'

// --- Trimming command output -------------------------------------------------
// The engine already moves output past ~30k characters to a file. Below that,
// a long log still costs thousands of tokens each time, and usually only its
// start (what ran) and its end (the error, the summary) matter.
const TRIM_OVER = 8_000 // characters
const KEEP_LINES = 60 // from each end
const KEEP_CHARS = 2_500 // from each end, for output with very long lines
export const FULL_MARKER = '# lean:full' // put in a command to keep its output whole

export function trim(text: string): string {
  if (text.length <= TRIM_OVER) {
    return text
  }
  const lines = text.split('\n')
  let head = lines.slice(0, KEEP_LINES).join('\n')
  let tail = lines.length > KEEP_LINES * 2 ? lines.slice(-KEEP_LINES).join('\n') : ''

  if (tail === '') {
    head = text.slice(0, KEEP_CHARS)
    tail = text.slice(-KEEP_CHARS)
  }
  head = head.slice(0, KEEP_CHARS)
  tail = tail.slice(-KEEP_CHARS)
  const cut = text.length - head.length - tail.length

  return (
    `${head}\n\n[lean: ${cut.toLocaleString('en-US')} characters from the middle of this output were left out to save tokens. ` +
    `Re-run piped through grep, sed -n or tail for the part you need, or add "${FULL_MARKER}" to the command to see it whole.]\n\n${tail}`
  )
}

// --- Files not worth reading whole --------------------------------------------
const JUNK: readonly [RegExp, string][] = [
  [
    /(^|\/)(package-lock\.json|npm-shrinkwrap\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb?|Cargo\.lock|poetry\.lock|Pipfile\.lock|uv\.lock|Gemfile\.lock|composer\.lock|go\.sum)$/,
    'a lockfile',
  ],
  [/(^|\/)(node_modules|\.next|\.nuxt|\.turbo|\.cache|__pycache__|\.venv|venv)\//, 'a dependency or cache folder'],
  [/(^|\/)(dist|build|out|coverage)\//, 'build output'],
  [/\.(min\.js|min\.css|map)$/, 'a minified or source-map file'],
]

export function junkKind(path: string): string | undefined {
  return JUNK.find(([pattern]) => pattern.test(path))?.[1]
}

// --- Compaction -----------------------------------------------------------------
const COMPACT_GUIDE =
  'Keep the summary tight. Keep: the goal, decisions and why, file paths changed or important, ' +
  'commands that matter, errors still open, and the next steps. Drop raw tool output, file contents ' +
  'that can be re-read, and anything already resolved.'

// The fields of Bash's result this mod reads; the rest pass through untouched.
type BashOutput = {
  stdout?: unknown
  stderr?: unknown
  isImage?: boolean
  persistedOutputPath?: string
  backgroundTaskId?: string
}

// --- Status line ------------------------------------------------------------------
function k(tokens: number): string {
  return tokens >= 1000 ? `${Math.round(tokens / 1000)}k` : String(tokens)
}

export const register: Register = on => {
  const warned = new Set<number>()

  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    const ran = await next(e)

    if (e.command.includes(FULL_MARKER) || ran.deny !== undefined || ran.isError === true) {
      return ran
    }
    const out = ran.result as BashOutput | null | undefined

    if (
      typeof out !== 'object' ||
      out === null ||
      typeof out.stdout !== 'string' ||
      out.isImage === true ||
      out.persistedOutputPath !== undefined ||
      out.backgroundTaskId !== undefined
    ) {
      return ran
    }
    const stdout = trim(out.stdout)
    const stderr = typeof out.stderr === 'string' ? trim(out.stderr) : out.stderr

    if (stdout === out.stdout && stderr === out.stderr) {
      return ran
    }

    return { ...ran, result: { ...out, stdout, stderr } }
  })

  on('tool.call', { tool: 'Read' }, ($, e, next) => {
    const isTargeted = e.offset !== undefined || e.limit !== undefined
    const kind = isTargeted ? undefined : junkKind(e.file_path)

    if (kind === undefined) {
      return next(e)
    }

    return {
      deny:
        `lean: ${e.file_path} is ${kind}; reading it whole costs many tokens for little use. ` +
        'Grep it for what you need, or Read it with offset and limit if you really need a section.',
    }
  })

  on('session.compact', ($, e, next) => {
    if (e.trigger === 'precompute' || e.agentId !== undefined) {
      return next(e)
    }
    const instructions = e.instructions ? `${e.instructions}\n\n${COMPACT_GUIDE}` : COMPACT_GUIDE

    return next({ ...e, instructions })
  })

  on('session.measure', ($, e, next) => {
    const { tokens, window, percent } = e.context

    if (tokens !== undefined && percent !== undefined) {
      const cost = e.cost ? ` · ~$${e.cost.usd.toFixed(2)} est.` : ''
      $.ui.status(`⛁ context ${percent}% · ${k(tokens)}/${k(window)}${cost}`)

      for (const mark of [75, 90]) {
        if (percent >= mark && !warned.has(mark)) {
          warned.add(mark)
          $.ui.toast(`Context is ${percent}% full. /compact now, or start a fresh chat for a new task, to save tokens.`)
        }
      }
      if (percent < 50) {
        warned.clear()
      }
    }

    return next(e)
  })
}

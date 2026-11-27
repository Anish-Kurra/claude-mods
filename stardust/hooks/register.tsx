import type { Register } from 'claude-code'

const WORDS = [
  'Stargazing',
  'Charting constellations',
  'Chasing comets',
  'Weaving starlight',
  'Orbiting',
  'Catching auroras',
  'Gathering stardust',
  'Aligning planets',
  'Tracing nebulae',
  'Riding the solar wind',
]
const SPARKS = ['✦', '✧', '⋆', '✷', '✶']

// 24-bit SGR: a violet → teal → green ramp, one color per character.
const RAMP: readonly [number, number, number][] = [
  [155, 107, 255],
  [124, 140, 255],
  [60, 198, 255],
  [63, 224, 166],
]

function lerp(t: number): [number, number, number] {
  const scaled = t * (RAMP.length - 1)
  const i = Math.min(Math.floor(scaled), RAMP.length - 2)
  const f = scaled - i
  const [a, b] = [RAMP[i]!, RAMP[i + 1]!]

  return [0, 1, 2].map(k => Math.round(a[k]! + (b[k]! - a[k]!) * f)) as [number, number, number]
}

function gradient(text: string): string {
  const chars = [...text]

  return (
    chars
      .map((c, i) => {
        const [r, g, b] = lerp(chars.length < 2 ? 0 : i / (chars.length - 1))

        return `\u001b[38;2;${r};${g};${b}m${c}`
      })
      .join('') + '\u001b[0m'
  )
}

function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)]!
}

function clock(seconds: number): string {
  return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${seconds % 60}s`
}

export const register: Register = on => {
  let turns = 0
  let tools = 0
  let totalTools = 0
  let startedAt = 0
  let word = pick(WORDS)

  on('session.start', ($, e, next) => {
    $.ui.status('✦ stardust · ready when you are')

    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    startedAt = await $.clock.now()
    turns += 1
    tools = 0
    word = pick(WORDS)
    $.ui.status(`✧ turn ${turns} · ${word.toLowerCase()}…`)

    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    tools += 1
    totalTools += 1
    $.ui.status(`${pick(SPARKS)} turn ${turns} · ${tools} tool${tools === 1 ? '' : 's'} · ${e.tool}`)

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const seconds = Math.max(0, Math.round(((await $.clock.now()) - startedAt) / 1000))
    $.ui.status(
      `✦ turn ${turns} · ${clock(seconds)} · ${tools} tool${tools === 1 ? '' : 's'} · ${totalTools} this session`,
    )

    if (seconds >= 90) {
      $.ui.toast(`✨ Landed after ${clock(seconds)} and ${tools} tools`)
    }

    return next(e)
  })

  // The working line: starlit words where the surface shows a generic word,
  // and a sparkle in place of the ellipsis everywhere.
  on('ui.render', { component: 'Spinner' }, ($, e, next) => {
    const isGeneric = e.surface === 'terminal' || e.props.word === 'Working'

    return next({
      ...e,
      props: {
        ...e.props,
        word: isGeneric && e.props.mode !== 'tool-use' ? word : e.props.word,
        suffix: ' ✦',
      },
    })
  })

  // The terminal's own status line: a gradient badge ahead of whatever the
  // person's statusLine command prints.
  on('ui.render', { component: 'StatusLine' }, ($, e, next) => {
    if (e.props.isManaged) {
      return next(e)
    }
    const badge = gradient(e.props.isWorking ? `✧ ${word.toLowerCase()} ✧` : '✦ stardust ✦')
    const text = e.props.text === null ? badge : `${badge}  ${e.props.text}`

    return next({ ...e, props: { ...e.props, text } })
  })
}

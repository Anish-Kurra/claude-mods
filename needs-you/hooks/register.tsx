import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Waiting } from '../types'

const waiting = atom({ plugin: 'needs-you', key: 'waiting' } as const, [] as readonly Waiting[])
const problem = atom({ plugin: 'needs-you', key: 'problem' } as const, null as string | null)

const EVERY_MS = 15_000
const MAX_TITLE = 28

type Row = { sessionId?: string; id?: string; title?: string; state?: string }

function shorten(title: string): string {
  return title.length > MAX_TITLE ? `${title.slice(0, MAX_TITLE - 1)}…` : title
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const check = async () => {
      try {
        const answer = await $.tool.call({ tool: 'mcp__ccd_session_mgmt__list_sessions', limit: 50 })

        if (answer.deny !== undefined) {
          await update($, problem, () => answer.deny)
          $.ui.status(`needs-you: ${answer.deny}`)
          return
        }

        const rows = JSON.parse(answer.text ?? '[]') as Row[]
        const found: Waiting[] = rows
          .filter(row => row.state === 'needs_input')
          .map(row => ({ id: row.sessionId ?? row.id ?? '', title: row.title ?? 'Untitled session' }))
          .filter(row => row.id !== '')

        await update($, waiting, () => found)
        if ((await read($, problem)) !== null) {
          $.ui.status(undefined)
        }
        await update($, problem, () => null)
      } catch (error) {
        await update($, problem, () => String(error))
        $.ui.status(`needs-you: ${String(error)}`)
      }
    }

    void check()
    $.clock.every(EVERY_MS, () => void check())

    return next(e)
  })

  on('ui.render', { component: 'PromptHint' }, async ($, e, next) => {
    if (e.surface !== 'desktop') {
      return next(e)
    }

    const list = await read($, waiting)

    if (list.length === 0) {
      return next(e)
    }

    const { Box, Button, Text } = $.ui.resolve(e)
    const hint = await next(e)

    const open = async (id: string) => {
      const answer = await $.tool.call({ tool: 'mcp__ccd_window__open_session_in', session_id: id, target: 'split' })

      if (answer.deny !== undefined) {
        $.ui.toast(`Couldn't open that session: ${answer.deny}`)
      }
    }

    return (
      <Box flexDirection="column">
        {hint}
        <Box flexDirection="row" gap={1}>
          <Text color="warning">Waiting on you:</Text>
          {list.map(row => (
            <Button key={row.id} label={shorten(row.title)} onPress={() => open(row.id)} />
          ))}
        </Box>
      </Box>
    )
  })
}

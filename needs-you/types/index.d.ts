export type Waiting = { id: string; title: string }

declare module 'claude-code' {
  interface PluginState {
    'needs-you': { waiting: readonly Waiting[]; problem: string | null }
  }
}

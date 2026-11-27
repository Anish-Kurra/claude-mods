import type { Register, ThemeSetArgs, ThemeSound, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'

// A deep navy night: navy surfaces with starlight text, and the accents are
// the aurora's own violet, teal and green.
const { theme, problems } = makeColors({
  label: 'Aurora',
  only: 'dark',
  roles: { accent: '#7ca2ff', danger: '#ff6b8a', success: '#3fe0a6', warning: '#ffc266', pro: '#c58bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b1733',
        'surface-1': '#10203f',
        'surface-2': '#132544',
        'surface-3': '#162949',
        'text-primary': '#eef3ff',
        'text-secondary': '#c4d0ea',
        'text-muted': '#9aabcc',
      },
    },
    git: { added: '#3fe0a6', removed: '#ff6b8a', modified: '#ffc266', merged: '#c58bff' },
  },
})

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#071230"/>
<stop offset="0.55" stop-color="#0d1f4a"/>
<stop offset="1" stop-color="#173068"/>
</linearGradient>
<linearGradient id="white" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
<stop offset="0.45" stop-color="#ffffff" stop-opacity="0.7"/>
<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
</linearGradient>
<linearGradient id="lavender" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#c9b8ff" stop-opacity="0"/>
<stop offset="0.5" stop-color="#b9a8ff" stop-opacity="0.45"/>
<stop offset="1" stop-color="#a8b8ff" stop-opacity="0"/>
</linearGradient>
<linearGradient id="mint" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#9ff0d4" stop-opacity="0"/>
<stop offset="0.5" stop-color="#8fe8cc" stop-opacity="0.4"/>
<stop offset="1" stop-color="#8fe8cc" stop-opacity="0"/>
</linearGradient>
<radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#fffdf2" stop-opacity="1"/>
<stop offset="0.3" stop-color="#fff6d8" stop-opacity="0.6"/>
<stop offset="1" stop-color="#fff6d8" stop-opacity="0"/>
</radialGradient>
<filter id="soft" x="-20%" y="-50%" width="140%" height="200%">
<feGaussianBlur stdDeviation="22"/>
</filter>
</defs>
<style>
.ribbon { transform-box: fill-box; transform-origin: 50% 50%; }
.r1 { animation: sway1 38s ease-in-out infinite alternate; }
.r2 { animation: sway2 46s ease-in-out infinite alternate; }
.r3 { animation: sway3 54s ease-in-out infinite alternate; }
.twinkle-a { animation: twinkle 7s ease-in-out infinite alternate; }
.twinkle-b { animation: twinkle 11s ease-in-out infinite alternate-reverse; }
.drift { animation: drift 120s linear infinite alternate; }
@keyframes sway1 { from { transform: translateX(-60px) skewX(-6deg) scaleY(0.95); opacity: 0.8; } to { transform: translateX(80px) skewX(5deg) scaleY(1.08); opacity: 1; } }
@keyframes sway2 { from { transform: translateX(70px) skewX(4deg) scaleY(1.05); opacity: 0.65; } to { transform: translateX(-90px) skewX(-5deg) scaleY(0.92); opacity: 0.95; } }
@keyframes sway3 { from { transform: translateX(-40px) scaleY(0.9); opacity: 0.55; } to { transform: translateX(60px) scaleY(1.1); opacity: 0.85; } }
@keyframes twinkle { from { opacity: 0.35; } to { opacity: 1; } }
@keyframes drift { from { transform: translateX(0); } to { transform: translateX(-40px); } }
</style>
<!-- deep navy sky -->
<rect width="1600" height="1000" fill="url(#sky)"/>
<!-- sparkles -->
<g class="drift" fill="#ffffff">
<g class="twinkle-a" opacity="0.8">
<circle cx="80" cy="60" r="1.4"/><circle cx="210" cy="140" r="1"/><circle cx="330" cy="40" r="1.6"/>
<circle cx="470" cy="110" r="1.1"/><circle cx="610" cy="30" r="1.3"/><circle cx="760" cy="90" r="1"/>
<circle cx="905" cy="50" r="1.5"/><circle cx="1040" cy="130" r="1.1"/><circle cx="1180" cy="70" r="1.4"/>
<circle cx="1320" cy="25" r="1"/><circle cx="1460" cy="120" r="1.5"/><circle cx="1560" cy="60" r="1.1"/>
<circle cx="150" cy="300" r="1"/><circle cx="1500" cy="330" r="1.2"/><circle cx="40" cy="420" r="1.3"/>
<circle cx="1580" cy="470" r="1"/><circle cx="120" cy="560" r="1.1"/><circle cx="1470" cy="600" r="1.3"/>
</g>
<g class="twinkle-b" opacity="0.7">
<circle cx="140" cy="190" r="1.2"/><circle cx="270" cy="80" r="0.9"/><circle cx="400" cy="200" r="1.3"/>
<circle cx="540" cy="60" r="0.9"/><circle cx="690" cy="170" r="1.2"/><circle cx="830" cy="20" r="1"/>
<circle cx="980" cy="180" r="0.9"/><circle cx="1110" cy="35" r="1.3"/><circle cx="1250" cy="160" r="1"/>
<circle cx="1390" cy="90" r="1.2"/><circle cx="1530" cy="200" r="0.9"/><circle cx="60" cy="250" r="1.2"/>
<circle cx="1550" cy="390" r="1.1"/><circle cx="90" cy="490" r="0.9"/><circle cx="1520" cy="540" r="1"/>
<circle cx="30" cy="640" r="1.1"/><circle cx="1590" cy="680" r="0.9"/><circle cx="200" cy="660" r="1"/>
</g>
</g>
<!-- moon glow, top right -->
<circle cx="1390" cy="150" r="110" fill="url(#sun)"/>
<circle cx="1390" cy="150" r="22" fill="#fbf6e6" opacity="0.92"/>
<!-- pastel ribbons -->
<g filter="url(#soft)">
<path class="ribbon r1" d="M-100 260 C 200 120, 420 360, 720 230 S 1180 120, 1700 250 L 1700 420 C 1300 300, 1000 470, 700 380 S 200 300, -100 430 Z" fill="url(#white)"/>
<path class="ribbon r2" d="M-100 170 C 260 60, 520 260, 860 150 S 1320 60, 1700 160 L 1700 300 C 1320 220, 980 360, 640 270 S 160 220, -100 320 Z" fill="url(#lavender)"/>
<path class="ribbon r3" d="M-100 340 C 300 260, 600 430, 960 330 S 1400 260, 1700 360 L 1700 470 C 1400 390, 1100 520, 800 450 S 260 400, -100 500 Z" fill="url(#mint)"/>
</g>
<!-- hills -->
<path d="M0 860 C 160 800, 300 830, 460 790 S 760 820, 920 780 S 1240 800, 1400 770 S 1560 790, 1600 780 L 1600 1000 L 0 1000 Z" fill="#0a1736"/>
<path d="M0 920 C 220 880, 420 910, 640 875 S 1020 905, 1220 870 S 1500 895, 1600 880 L 1600 1000 L 0 1000 Z" fill="#060f26"/>
</svg>`

const SOUND: ThemeSound = {
  ambience: {
    reverb: 0.6,
    layers: [
      { wave: 'pink', drone: true, gain: 0.08, filter: { type: 'lowpass', hz: 500, to: 900 } },
      { wave: 'sine', drone: true, notes: ['A2', 'E3'], gain: 0.06, tremolo: { hz: 0.1, depth: 0.4 } },
      { wave: 'bell', notes: ['A5', 'C#6', 'E6', 'F#6', 'B5'], scatter: 0.06, gain: 0.08, attack: 0.02, release: 3 },
    ],
  },
  cues: {
    send: { layers: [{ wave: 'triangle', notes: ['E5', 'A5'], step: 0.06, gain: 0.15, release: 0.3 }] },
    tool: { layers: [{ wave: 'sine', notes: ['A6'], gain: 0.04, release: 0.08 }] },
    done: { reverb: 0.5, layers: [{ wave: 'bell', notes: ['A5', 'C#6', 'E6'], step: 0.09, gain: 0.2, release: 1.4 }] },
    ask: { reverb: 0.4, layers: [{ wave: 'bell', notes: ['E6', 'C#6'], step: 0.12, gain: 0.18, release: 0.9 }] },
    error: { layers: [{ wave: 'triangle', notes: ['E4', 'C4'], step: 0.12, gain: 0.15, release: 0.4, glide: -2 }] },
    compact: { layers: [{ wave: 'pink', gain: 0.12, attack: 0.2, release: 0.8, filter: { type: 'bandpass', hz: 400, to: 2400 } }] },
    click: { reverb: 0.5, layers: [{ wave: 'bell', notes: ['A4', 'C#5', 'E5', 'F#5', 'A5', 'C#6'], gain: 0.15, release: 1.5 }] },
  },
}

const STYLE: ThemeStyle = {
  Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 24 },
  Heading: { color: '#b9cbff', fontWeight: 'semibold', letterSpacing: 0.3 },
  UserMessage: {
    color: '#ffffff',
    backgroundColor: '#4a56d0',
    fill: { gradient: { stops: ['#5a47d4', '#3a64d6'], angle: 135 } },
    radius: [18, 18, 4, 18],
    paddingX: 16,
    paddingY: 12,
    shadow: { y: 4, blur: 18, color: '#3a64d655' },
  },
  AssistantMessage: {
    color: '#eef3ff',
    backgroundColor: '#10203ff2',
    borderColor: '#7ca2ff2e',
    borderWidth: 1,
    radius: [4, 18, 18, 18],
    padding: 16,
    shadow: { y: 6, blur: 24, color: '#00000066' },
  },
  ToolUse: {
    color: '#c4d0ea',
    fontFamily: ['mono'],
    backgroundColor: '#132544f2',
    borderColor: '#3fe0a633',
    radius: 10,
    paddingX: 10,
    paddingY: 4,
  },
}

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'aurora', glass: { blur: 20, tint: '#0b1733', opacity: 0.55 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(`aurora: ${unpainted}`)
    }

    // Older builds refuse `sound` or `style`; step down until one set lands.
    const attempts: ThemeSetArgs[] = [
      { ...BASE, style: STYLE, sound: SOUND },
      { ...BASE, style: STYLE },
      BASE,
    ]

    for (const look of attempts) {
      try {
        const set = await $.theme.set(look)

        if (!set.isDrawn) {
          $.ui.log(`aurora: ${set.reason}`)
        }
        break
      } catch (error) {
        $.ui.log(`aurora: ${String(error)}`)
      }
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const isOurs = e.props.plugin === $.plugin.name && e.props.scene === 'aurora'

    if (!isOurs || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Soft aurora ribbons drifting across a deep navy night sky over dark hills" isInteractive />
  })
}

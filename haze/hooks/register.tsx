import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// A hazy morning sky: clear blue in the top-right corner, softening through
// pale sea-glass into warm sand at the foot. The palette itself is sky blue,
// so a browser tab, which draws no backdrop, still shows the blue.
const { theme, problems } = makeColors({
  label: 'Haze',
  only: 'light',
  roles: { accent: '#2b7fa8', danger: '#b3412f', success: '#3f7d4e', warning: '#9a6a12', pro: '#6a5a9a' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#c6dce6',
        'surface-1': '#d6e6ed',
        'surface-2': '#e6f0f3',
        'text-primary': '#1a2a31',
        'text-secondary': '#36494f',
        'text-muted': '#475960',
      },
    },
  },
})

// The picture, redrawn as still vector: a sand base, the sea-glass middle
// and the blue glow, each a blurred soft shape.
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="base" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#c9d6d3"/>
<stop offset="0.45" stop-color="#cdd4ce"/>
<stop offset="0.75" stop-color="#d9d8ce"/>
<stop offset="1" stop-color="#e2dccf"/>
</linearGradient>
<radialGradient id="blue" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#5fb2cf" stop-opacity="0.95"/>
<stop offset="0.55" stop-color="#7dbcd0" stop-opacity="0.55"/>
<stop offset="1" stop-color="#9cc5cf" stop-opacity="0"/>
</radialGradient>
<radialGradient id="glass" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#a8c8cf" stop-opacity="0.8"/>
<stop offset="1" stop-color="#b4cbcf" stop-opacity="0"/>
</radialGradient>
<radialGradient id="sand" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#e0dccf" stop-opacity="0.9"/>
<stop offset="1" stop-color="#ddd9cd" stop-opacity="0"/>
</radialGradient>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
<feGaussianBlur stdDeviation="40"/>
</filter>
</defs>
<rect width="1600" height="1000" fill="url(#base)"/>
<g filter="url(#soft)">
<ellipse cx="180" cy="380" rx="520" ry="300" fill="url(#sand)"/>
<ellipse cx="1050" cy="330" rx="700" ry="260" fill="url(#glass)"/>
<ellipse cx="1050" cy="20" rx="620" ry="230" fill="url(#blue)"/>
<ellipse cx="1500" cy="190" rx="260" ry="200" fill="url(#blue)"/>
<ellipse cx="800" cy="930" rx="1000" ry="180" fill="url(#sand)"/>
</g>
</svg>`

const LOOK: ThemeSetArgs = {
  colors: theme,
  // Light frosted glass, so the haze carries on behind the sidebar and title bar.
  backdrop: { scene: 'haze', glass: { blur: 8, tint: '#dcebf2', opacity: 0.12 } },
  overrideColorScheme: 'light',
  style: {
    UserMessage: { backgroundColor: '#eef5f8f2', radius: 16, shadow: { y: 2, blur: 10, color: '#3b5a6622' } },
    AssistantMessage: { backgroundColor: '#f7f5eff2', radius: 14, padding: 14, shadow: { y: 2, blur: 12, color: '#3b5a661f' } },
    ToolUse: { backgroundColor: '#f2f1ebe6', radius: 8, paddingX: 8 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      const { style: _style, ...plain } = LOOK
      set = await $.theme.set(plain)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A soft haze of sky blue fading into sand" />
  })
}

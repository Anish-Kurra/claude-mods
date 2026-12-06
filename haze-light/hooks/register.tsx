import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// A hazy morning sky: clear blue in the top-right corner, softening through
// pale sea-glass into warm sand at the foot.
const { theme, problems } = makeColors({
  label: 'Haze Light',
  only: 'light',
  roles: { accent: '#2b7fa8', danger: '#b3412f', success: '#3f7d4e', warning: '#9a6a12', pro: '#6a5a9a' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#eeede7',
        'surface-1': '#f5f4ef',
        'surface-2': '#fbfaf6',
        'text-primary': '#1f2a2e',
        'text-secondary': '#3e4b50',
        'text-muted': '#56636a',
      },
    },
  },
})

// The picture, redrawn as still vector: a sand base, the sea-glass middle
// and the blue glow, each a blurred soft shape.
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="base" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#e7f0ef"/>
<stop offset="0.45" stop-color="#edf1ed"/>
<stop offset="0.75" stop-color="#f3f2ec"/>
<stop offset="1" stop-color="#f7f4ec"/>
</linearGradient>
<radialGradient id="blue" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#9fd2e4" stop-opacity="0.7"/>
<stop offset="0.55" stop-color="#b6dbe6" stop-opacity="0.4"/>
<stop offset="1" stop-color="#cfe4ea" stop-opacity="0"/>
</radialGradient>
<radialGradient id="glass" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#d4e6ea" stop-opacity="0.7"/>
<stop offset="1" stop-color="#dbe8eb" stop-opacity="0"/>
</radialGradient>
<radialGradient id="sand" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#f6f3ea" stop-opacity="0.9"/>
<stop offset="1" stop-color="#f4f1e8" stop-opacity="0"/>
</radialGradient>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
<feGaussianBlur stdDeviation="40"/>
</filter>
</defs>
<rect width="1600" height="1000" fill="url(#base)"/>
<g filter="url(#soft)">
<ellipse cx="180" cy="380" rx="520" ry="300" fill="url(#sand)"/>
<ellipse cx="1050" cy="330" rx="700" ry="260" fill="url(#glass)"/>
<ellipse cx="1050" cy="120" rx="640" ry="300" fill="url(#blue)"/>
<ellipse cx="1500" cy="300" rx="280" ry="250" fill="url(#blue)"/>
<ellipse cx="800" cy="930" rx="1000" ry="180" fill="url(#sand)"/>
</g>
</svg>`

const LOOK: ThemeSetArgs = {
  colors: theme,
  // Light frosted glass, so the haze carries on behind the sidebar and title bar.
  backdrop: { scene: 'haze', glass: { blur: 4, tint: '#fafbf9', opacity: 0.06 } },
  overrideColorScheme: 'light',
  style: {
    UserMessage: { backgroundColor: '#fbfcfaf2', radius: 16, shadow: { y: 2, blur: 10, color: '#3b5a6616' } },
    AssistantMessage: { backgroundColor: '#fdfcf9f5', radius: 14, padding: 14, shadow: { y: 2, blur: 12, color: '#3b5a6614' } },
    ToolUse: { backgroundColor: '#f8f7f2ec', radius: 8, paddingX: 8 },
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
      try {
        set = await $.theme.set(plain)
      } catch (again) {
        // Headless sessions have no window to theme, so there is nothing to set.
        $.ui.log(String(again))
        return next(e)
      }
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

    return <Svg source={SCENE} alt="A pale haze of sky blue fading into sand" />
  })
}

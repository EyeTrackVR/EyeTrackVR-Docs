//https://vitepress.vuejs.org/guide/theme-introduction#customizing-css
import { ThemeSettings } from '../../src/custom/theme'
import { inBrowser, useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import '../../src/styles/imports.css'
import { h, watchEffect } from 'vue'

/**
 * Two-tone wordmark, matching the eyetrackvr.dev brand: "EyeTrack" in the
 * surrounding text colour and "VR" in the #b5a0ee accent.
 *
 * VitePress interpolates `themeConfig.siteTitle` as plain text, so the
 * wordmark is injected through the layout's `nav-bar-title-after` slot and
 * `siteTitle` is switched off in the theme config.
 */
const ETVRWordmark = () =>
    h('span', { class: 'etvr-wordmark' }, [
        'EyeTrack',
        h('span', { class: 'brand-vr' }, 'VR'),
        ' Docs'
    ])

/**
 * Pointer highlight for the "frosted" controls, ported from the landing page's
 * script.js: a small radial gradient follows the cursor inside the surface via
 * --pointer-x / --pointer-y. Delegated from the document so it keeps working
 * after client-side navigation, and skipped for touch and reduced motion.
 */
function setupFrostedGlow() {
    const FROSTED = '.VPButton.alt, .VPSocialLink'
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const surfaceOf = (target: EventTarget | null) =>
        target instanceof Element ? target.closest<HTMLElement>(FROSTED) : null

    document.addEventListener('pointermove', (event) => {
        const surface = surfaceOf(event.target)
        if (!surface || event.pointerType === 'touch' || reducedMotion.matches) {
            return
        }
        const bounds = surface.getBoundingClientRect()
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
            surface.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
            surface.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
        })
    })

    document.addEventListener('pointerout', (event) => {
        const surface = surfaceOf(event.target)
        if (!surface || surface.contains(event.relatedTarget as Node)) {
            return
        }
        surface.style.removeProperty('--pointer-x')
        surface.style.removeProperty('--pointer-y')
    })
}

/**
 * The home page's ambient light leans toward the cursor, easing in and out so
 * it feels alive rather than attached. Ported from the landing page's
 * script.js. It only writes --glow-x / --glow-y on <html>; the CSS in
 * src/styles/theme.css does the rest and only on the home page, so documentation
 * pages never pay for it.
 */
function setupBloom() {
    if (!window.matchMedia('(pointer: fine)').matches) {
        return
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const root = document.documentElement
    const reach = 90
    let targetX = 0
    let targetY = 0
    let x = 0
    let y = 0
    let x2 = 0
    let y2 = 0
    let frame = 0

    const settle = () => {
        x += (targetX - x) * 0.04
        y += (targetY - y) * 0.04
        // A second light trails the first the other way, more slowly, so the
        // response has two speeds.
        x2 += (-targetX * 0.6 - x2) * 0.015
        y2 += (-targetY * 0.6 - y2) * 0.015
        root.style.setProperty('--glow-x', `${x.toFixed(1)}px`)
        root.style.setProperty('--glow-y', `${y.toFixed(1)}px`)
        root.style.setProperty('--glow2-x', `${x2.toFixed(1)}px`)
        root.style.setProperty('--glow2-y', `${y2.toFixed(1)}px`)
        const unsettled =
            Math.abs(targetX - x) +
            Math.abs(targetY - y) +
            Math.abs(-targetX * 0.6 - x2) +
            Math.abs(-targetY * 0.6 - y2)
        frame = unsettled > 0.1 ? requestAnimationFrame(settle) : 0
    }

    window.addEventListener('pointermove', (event) => {
        if (reducedMotion.matches || !document.querySelector('.VPHome')) {
            return
        }
        targetX = (event.clientX / window.innerWidth - 0.5) * 2 * reach
        targetY = (event.clientY / window.innerHeight - 0.5) * 2 * reach
        if (!frame) {
            frame = requestAnimationFrame(settle)
        }
    })
}

const CustomTheme = {
    ...DefaultTheme,
    enhanceApp(ctx) {
        DefaultTheme.enhanceApp?.(ctx)
        if (inBrowser) {
            setupFrostedGlow()
            setupBloom()
        }
    },
    setup() {
        const { lang } = useData()
        watchEffect(() => {
            if (inBrowser) {
                document.cookie = `nf_lang=${lang.value}; expires=Mon, 1 Jan 2024 00:00:00 UTC; path=/`
            }
        })
    },
    Layout: () =>
        h(DefaultTheme.Layout, null, {
            'nav-bar-title-after': () => h(ETVRWordmark)
        }),
    ...ThemeSettings
}

export default CustomTheme

import { useLayoutEffect, useEffect, useRef, useState } from 'react'
import ConsoleFrame, { getPortalNode } from './components/ConsoleFrame'
import DataPanel from './components/DataPanel'
import ProgressRail from './components/ProgressRail'
import Scrim from '../../shared/ui/Scrim'
import HydraStage from './scenes/HydraStage'
import useSectionProgress from '../../shared/hooks/useSectionProgress'
import useReducedMotion from '../../shared/hooks/useReducedMotion'
import { hydraProgress } from './animations/hydraProgress'
import { gsap } from './animations/scrollSetup'
import { applyReveal, clamp01, easePower1InOut, easePower1Out } from './animations/reveal'
import { BEATS, CONSOLE_HOLD, SCENES, STAGE_SCROLL } from './data/hydraTimings'
import { consoleRect } from './data/consoleRect'
import '../../shared/design/sections.css'

// Scene 08 one-shots, once per session (SCENES.md): the sidebar cascade
// latch and the captured still of the WP5 frame, both survive remounts
let cascadeLatchedThisSession = false
let cachedCapture = null

function sceneIndexAt(p) {
  for (let i = SCENES.length - 1; i >= 0; i -= 1) {
    if (p >= SCENES[i].from) return i
  }
  return 0
}

// Synchronizes the indicator tick with the physical positions of the scenes
function railProgressAt(p) {
  const n = SCENES.length
  if (p <= SCENES[0].from) return 0
  if (p >= SCENES[n - 1].from) return 100
  for (let i = 0; i < n - 1; i += 1) {
    const cur = SCENES[i]
    const next = SCENES[i + 1]
    if (p >= cur.from && p < next.from) {
      const t = (p - cur.from) / (next.from - cur.from)
      return ((i + t) / (n - 1)) * 100
    }
  }
  return 100
}

// One continuous shot: the section pins for STAGE_SCROLL px and everything
// below derives from the single progress value p (no time-based tweens).
export default function Hydra() {
  const sectionRef = useRef(null)
  const els = useRef({})
  const reduced = useReducedMotion()
  const [sceneIdx, setSceneIdx] = useState(0)
  const sceneIdxRef = useRef(0)
  // Scene 08 console state
  const [consoleMounted, setConsoleMounted] = useState(false)
  const [cascadeFired, setCascadeFired] = useState(cascadeLatchedThisSession)
  const [still, setStill] = useState(() => (cachedCapture ? cachedCapture.url : null))
  const [hoursToPeak, setHoursToPeak] = useState(14)
  const hoursRef = useRef(14)
  const consoleMountedRef = useRef(false)
  const consoleAppliedRef = useRef(false)
  const panelHomeRef = useRef(null)
  const slotTargetRef = useRef(null)
  const captureRef = useRef(null)
  const capturePromiseRef = useRef(null)
  const renderHooksRef = useRef(null)
  const stillRefreshesRef = useRef(0)
  // still swap state: desired mode plus a sequence token; any direction
  // change bumps the token, cancelling the pending hide of the other layer
  const stillModeRef = useRef(false)
  const swapSeqRef = useRef(0)
  // fixed canvas from p 0.970: home parent and slot for the restore
  const canvasFixedRef = useRef(false)
  const canvasHomeRef = useRef(null)
  const canvasDimsRef = useRef(null)

  // Cleanup: restore canvas to its original parent before unmount if it was moved to a portal
  // This prevents React from throwing "NotFoundError: Failed to execute 'removeChild'" on route changes
  useLayoutEffect(() => {
    const currentEls = els.current;
    return () => {
      if (canvasHomeRef.current && currentEls.canvas) {
        const c = currentEls.canvas;
        c.style.position = '';
        c.style.zIndex = '';
        c.style.top = '';
        c.style.bottom = '';
        c.style.height = '';
        if (canvasHomeRef.current.parent) {
          canvasHomeRef.current.parent.insertBefore(c, canvasHomeRef.current.next);
        }
        canvasHomeRef.current = null;
        canvasFixedRef.current = false;
      }
    };
  }, []);

  const registerEl = (key) => (node) => {
    // eslint-disable-next-line react-hooks/refs
    if(els.current)els.current[key]=node
  }

  const onProgress = (p) => {
    hydraProgress.set(p)
    const e = els.current

    // discrete state: rail highlight, panel content
    const si = sceneIndexAt(p)
    if (si !== sceneIdxRef.current) {
      sceneIdxRef.current = si
      setSceneIdx(si)
    }

    // exposure: 35% at rest (higher on mobile for instant visibility) to 100% by 0.08 (Scene 00).
    if (e.canvas) {
      const isMobile = window.innerWidth < 640
      const baseExposure = isMobile ? 0.45 : 0.25
      const exposure = baseExposure + (1 - baseExposure) * clamp01(p / BEATS.exposureRampEnd)
      gsap.set(e.canvas, { opacity: exposure })
    }

    // Scene 08 console: the full-bleed canvas scales, translates and crops
    // into the console slot over 0.950 to 0.970. The viewer is never
    // resized and the camera stays frozen at WP5; this is a CSS transform
    // computed from the same rect the chrome layer draws at. The data
    // panel migrates to the strip band on the same easing.
    const cb = BEATS.console
    const inConsole = p >= cb.shrinkFrom
    const chromeOn = p > cb.shrinkFrom
    if (consoleMountedRef.current !== chromeOn) {
      consoleMountedRef.current = chromeOn
      setConsoleMounted(chromeOn)
    }
    if (e.canvas) {
      // Defect A (round 2a-fix-2): from p 0.970 the canvas container is
      // position fixed and lives in the console layer's portal node, so
      // the section's post-unpin transform (ScrollTrigger translates the
      // released section, making it the containing block for any fixed
      // descendant) cannot move the map on a lagging scrub tick. While
      // pinned the section sits at viewport (0,0) with an identity
      // transform, so the toggle is pixel-identical at the 0.970 boundary.
      // z-index 5 lifts it above the layer (z 4): nothing in the chrome
      // overlaps the slot rect at t = 1, and the still stays beneath the
      // canvas for the overlapped handoff.
      const fixedOn = p >= cb.shrinkTo
      if (fixedOn !== canvasFixedRef.current) {
        canvasFixedRef.current = fixedOn
        if (fixedOn) {
          canvasHomeRef.current = { parent: e.canvas.parentNode, next: e.canvas.nextSibling }
          e.canvas.style.position = 'fixed'
          e.canvas.style.zIndex = '5'
          const layer = getPortalNode()
          layer.insertBefore(e.canvas, layer.firstChild)
        } else if (canvasHomeRef.current) {
          e.canvas.style.position = ''
          e.canvas.style.zIndex = ''
          e.canvas.style.top = ''
          e.canvas.style.bottom = ''
          e.canvas.style.height = ''
          canvasHomeRef.current.parent.insertBefore(e.canvas, canvasHomeRef.current.next)
          canvasHomeRef.current = null
        }
      }
      if (inConsole) {
        const t = easePower1InOut(clamp01((p - cb.shrinkFrom) / (cb.shrinkTo - cb.shrinkFrom)))
        // the shrink target is the map column's MEASURED rect (the slot
        // element the chrome lays out), device-rounded, read at shrink
        // start and on resize, never consoleRect maths: a classic
        // scrollbar makes window.innerWidth 17px wider than the layout
        // viewport and cost the canvas 8px of the column (round 2a-fix)
        if (!slotTargetRef.current || !slotTargetRef.current.measured) {
          const dpr = window.devicePixelRatio || 1
          const roundD = (v) => Math.round(v * dpr) / dpr
          const slotEl = document.querySelector('.console-frame__slot')
          if (slotEl) {
            const r = slotEl.getBoundingClientRect()
            slotTargetRef.current = { x: roundD(r.left), y: roundD(r.top), w: roundD(r.width), h: roundD(r.height), measured: true }
          } else if (!slotTargetRef.current) {
            // one-frame fallback until the chrome portal mounts: the same
            // numbers the slot will be laid out from
            const rc = consoleRect(document.documentElement.clientWidth, document.documentElement.clientHeight, window.innerWidth)
            slotTargetRef.current = { x: roundD(rc.x), y: roundD(rc.y + rc.titleH), w: roundD(rc.w), h: roundD(rc.h), measured: false }
          }
        }
        const target = slotTargetRef.current
        if (!canvasDimsRef.current) {
          canvasDimsRef.current = { w: e.canvas.offsetWidth || window.innerWidth, h: e.canvas.offsetHeight || window.innerHeight }
        }
        const cw = canvasDimsRef.current.w
        const chn = canvasDimsRef.current.h
        const sf = Math.max(target.w / cw, target.h / chn)
        const scale = 1 + (sf - 1) * t
        const boxW = cw + (target.w - cw) * t
        const boxH = chn + (target.h - chn) * t
        const cropX = Math.max(0, cw * scale - boxW)
        const cropY = Math.max(0, chn * scale - boxH)
        const clipX = cropX / 2 / scale
        const clipY = cropY / 2 / scale
        // direct styles at full double precision (gsap quantises scale)
        e.canvas.style.transformOrigin = '0px 0px'
        e.canvas.style.transform = `translate(${target.x * t - cropX / 2}px, ${target.y * t - cropY / 2}px) scale(${scale})`
        e.canvas.style.clipPath = `inset(${clipY}px ${clipX}px ${clipY}px ${clipX}px)`
        if (e.vignette) gsap.set(e.vignette, { opacity: 1 - t })
        if (e.panel) {
          if (!panelHomeRef.current) panelHomeRef.current = e.panel.getBoundingClientRect()
          const home = panelHomeRef.current
          const rect = { x: target.x, w: target.w, stripH: consoleRect(document.documentElement.clientWidth, document.documentElement.clientHeight, window.innerWidth).stripH }
          const stripTop = target.y + target.h
          gsap.set(e.panel, {
            left: home.x + (rect.x - home.x) * t,
            top: home.y + (stripTop - home.y) * t,
            width: home.width + (rect.w - home.width) * t,
            height: home.height + (rect.stripH - home.height) * t,
            right: 'auto',
            bottom: 'auto',
          })
          // the panel content fades out as it docks; the strip row itself
          // is ConsoleFrame's and fades in there on the same curve
          if (e.panelGrid) gsap.set(e.panelGrid, { opacity: 1 - clamp01(t * 2) })
        }
        consoleAppliedRef.current = true
      } else if (consoleAppliedRef.current) {
        consoleAppliedRef.current = false
        panelHomeRef.current = null
        slotTargetRef.current = null
        canvasDimsRef.current = null
        // a blow-through jump from past the release straight below the
        // console window: make sure the live canvas is back
        if (stillModeRef.current) swapToLive()
        e.canvas.style.transform = ''
        e.canvas.style.clipPath = ''
        e.canvas.style.transformOrigin = ''
        if (e.vignette) gsap.set(e.vignette, { clearProps: 'opacity' })
        if (e.panel) gsap.set(e.panel, { clearProps: 'left,top,width,height,right,bottom' })
        if (e.panelGrid) gsap.set(e.panelGrid, { clearProps: 'opacity' })
      }
    }

    // headline beats (Steps 02 to 08: Top plate + Bottom plate pattern)
    const { plates } = BEATS
    applyReveal(e.plate02Top, p, plates.p02.topIn, plates.p02.out, { reduced })
    applyReveal(e.plate02Btm, p, plates.p02.btmIn, plates.p02.out, { reduced, fadeIn: 0.03 })

    applyReveal(e.plate03Top, p, plates.p03.topIn, plates.p03.out, { reduced })
    applyReveal(e.plate03Btm, p, plates.p03.btmIn, plates.p03.out, { reduced, fadeIn: 0.03 })

    applyReveal(e.plate04Top, p, plates.p04.topIn, plates.p04.out, { reduced })
    applyReveal(e.plate04Btm, p, plates.p04.btmIn, plates.p04.out, { reduced, fadeIn: 0.03 })

    applyReveal(e.plate05Top, p, plates.p05.topIn, plates.p05.out, { reduced })
    applyReveal(e.plate05Btm, p, plates.p05.btmIn, plates.p05.out, { reduced, fadeIn: 0.03 })

    applyReveal(e.plate06Top, p, plates.p06.topIn, plates.p06.out, { reduced })
    applyReveal(e.plate06Btm, p, plates.p06.btmIn, plates.p06.out, { reduced, fadeIn: 0.03 })

    applyReveal(e.plate07Top, p, plates.p07.topIn, plates.p07.out, { reduced })
    applyReveal(e.plate07Btm, p, plates.p07.btmIn, plates.p07.out, { reduced, fadeIn: 0.03 })

    applyReveal(e.plate08Top, p, plates.p08.topIn, plates.p08.out, { reduced })
    applyReveal(e.plate08Btm, p, plates.p08.btmIn, plates.p08.out, { reduced, fadeIn: 0.03, outEnd: plates.p08.outEnd })

    // data panel: appears at Scene 04 (slides up 16px).
    // On mobile devices, fade out before plate 07/08 to prevent overlapping with the large text plates.
    // On desktop, it docks into the console strip at BEATS.console.shrinkFrom.
    const isMobile = window.innerWidth < 768
    const panelOut = isMobile ? BEATS.plates.p07.topIn - 0.02 : Infinity
    applyReveal(e.panel, p, BEATS.panelIn, panelOut, { reduced, dy: 16 })
    if (e.rainVal) {
      const t = clamp01((p - BEATS.rain.from) / (BEATS.rain.to - BEATS.rain.from))
      e.rainVal.textContent = String(Math.round(184 * t))
    }
    if (e.hoursVal) {
      const t = clamp01((p - BEATS.flood.from) / (BEATS.flood.to - BEATS.flood.from))
      const hours = Math.round(14 - 2 * t)
      e.hoursVal.textContent = String(hours)
      // same state feeds the console strip row, via props (Fix 4)
      if (hoursRef.current !== hours) {
        hoursRef.current = hours
        setHoursToPeak(hours)
      }
    }

    if (e.tick) gsap.set(e.tick, { top: `${railProgressAt(p)}%` })

    // rail: slides in from right to left (x: 40 -> 0) on arrival,
    // and disappears sliding out to the right (x: 0 -> 40) before Scene 08 reveal.
    if (e.rail) {
      const tIn = easePower1Out(clamp01(p / BEATS.rail.fadeIn))
      const outSpan = BEATS.rail.outEnd - BEATS.rail.outStart
      const tOut = clamp01((p - BEATS.rail.outStart) / outSpan)
      const opacity = reduced ? (p > 0 && p < BEATS.rail.outEnd ? 1 : 0) : Math.min(tIn, 1 - tOut)
      const x = reduced ? 0 : (1 - tIn) * 40 + tOut * 40
      gsap.set(e.rail, {
        opacity,
        x,
        visibility: opacity > 0.001 ? 'visible' : 'hidden',
      })
    }
  }

  // ---- still swap: overlapped handoff in both directions (SCENES.md) ----
  // Live to still: still set visible beneath the canvas, await img.decode()
  // and one frame, then hide the canvas. Still to live: canvas shown above
  // the still, await a real render pass (scene.postRender) and one frame,
  // then hide the still. No timeouts, no transitions; a reversal bumps the
  // sequence token and the stale hide never runs.
  const nextFrame = () => new Promise((resolve) => window.requestAnimationFrame(resolve))
  const ensureCapture = () => {
    if (cachedCapture) {
      // setState bails on the identical string, so this is a cheap no-op
      // on every call after the first
      setStill(cachedCapture.url)
      return Promise.resolve(cachedCapture)
    }
    if (!capturePromiseRef.current && captureRef.current) {
      capturePromiseRef.current = Promise.resolve(captureRef.current())
        .then((cap) => {
          capturePromiseRef.current = null
          if (cap) {
            cachedCapture = cap
            setStill(cap.url)
            // warm the decoded bitmap so the swap's decode resolves at once
            const im = new window.Image()
            im.src = cap.url
            im.decode().catch(() => {})
          }
          return cap || null
        })
        .catch(() => {
          capturePromiseRef.current = null
          return null
        })
    }
    return capturePromiseRef.current || Promise.resolve(null)
  }
  const swapToStill = () => {
    if (stillModeRef.current) return
    stillModeRef.current = true
    const seq = ++swapSeqRef.current
    ;(async () => {
      const cap = await ensureCapture()
      if (swapSeqRef.current !== seq) return
      if (!cap) {
        // capture failed: keep the live canvas rather than going blank
        stillModeRef.current = false
        return
      }
      // the img mounts with the console layer; a blow-through scroll can
      // release the pin before the scrub mounts it, so wait for it
      let img = document.querySelector('.console-frame__still')
      while ((!img || !img.getAttribute('src')) && swapSeqRef.current === seq) {
        await nextFrame()
        img = document.querySelector('.console-frame__still')
      }
      if (swapSeqRef.current !== seq) return
      img.style.visibility = 'visible'
      try {
        await img.decode()
      } catch {
        /* a failed decode still paints whatever is loaded */
      }
      if (swapSeqRef.current !== seq) return
      await nextFrame()
      if (swapSeqRef.current !== seq) return
      if (els.current.canvas) els.current.canvas.style.visibility = 'hidden'
    })()
  }
  const swapToLive = () => {
    if (!stillModeRef.current) return
    stillModeRef.current = false
    const seq = ++swapSeqRef.current
    ;(async () => {
      if (els.current.canvas) els.current.canvas.style.visibility = ''
      const hooks = renderHooksRef.current
      if (hooks?.awaitRender) await hooks.awaitRender()
      if (swapSeqRef.current !== seq) return
      await nextFrame()
      if (swapSeqRef.current !== seq) return
      const img = document.querySelector('.console-frame__still')
      if (img) img.style.visibility = 'hidden'
    })()
  }

  // 2a-live: the swap no longer fires at the unpin; the console stays live
  // through the hold and the handoff runs at the console release point,
  // triggered synchronously by the release evaluation (onConsoleRelease
  // below), the same scroll-tick computation that flips the layer to
  // absolute. The canvas converts to the layer's absolute release offset
  // in the same tick so canvas and still scroll together mid-handoff.
  const onConsoleRelease = (released, releaseTop) => {
    const e = els.current
    if (e.canvas && canvasFixedRef.current) {
      if (released) {
        e.canvas.style.position = 'absolute'
        e.canvas.style.top = `${releaseTop}px`
        e.canvas.style.bottom = 'auto'
        e.canvas.style.height = '100vh'
      } else {
        e.canvas.style.position = 'fixed'
        e.canvas.style.top = ''
        e.canvas.style.bottom = ''
        e.canvas.style.height = ''
      }
    }
    if (released) swapToStill()
    else swapToLive()
  }

  useSectionProgress(sectionRef, {
    pin: true,
    distance: STAGE_SCROLL,
    onUpdate: onProgress,
    // sidebar cascade one-shot: a latch on the emitted p, not a
    // ScrollTrigger callback, so a fast scroll that skips frames still
    // fires it; once per session
    latches: [
      {
        at: BEATS.console.cascadeAt,
        fire: () => {
          if (!cascadeLatchedThisSession) {
            cascadeLatchedThisSession = true
            setCascadeFired(true)
          }
        },
      },
    ],
  })

  // the measured shrink target re-reads on resize
  useEffect(() => {
    const onResize = () => {
      slotTargetRef.current = null
      canvasDimsRef.current = null
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // pre-capture: the composite still is captured and warm-decoded on
  // arrival at the scene's end, so the handoff at the release never waits
  // on the async capture; the fallback scroll check mirrors the console
  // layer's release computation and covers a missed release callback only
  // (SCENES.md, rounds 2a-fix-2 and 2a-live)
  useEffect(() => {
    const unsubscribe = hydraProgress.subscribe((p) => {
      if (p >= 0.999) ensureCapture()
    })
    const fallback = () => {
      const section = sectionRef.current
      if (!section) return
      const past = -section.getBoundingClientRect().top
      const hold = CONSOLE_HOLD * document.documentElement.clientHeight
      if (past >= hold) swapToStill()
      else if (stillModeRef.current) swapToLive()
    }
    window.addEventListener('scroll', fallback, { passive: true })
    return () => {
      window.removeEventListener('scroll', fallback)
      unsubscribe()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const scene = sceneIdx + 1
  let readouts
  let status
  if (scene === 6) {
    readouts = [{ label: 'RAINFALL', value: '0', unit: 'mm / 12 h', valueRef: registerEl('rainVal') }]
    status = { tone: 'caution', label: 'HEAVY RAINFALL' }
  } else if (scene >= 7) {
    readouts = [
      { label: 'RIVER LEVEL', value: '4.2 m', unit: 'above baseline' },
      { label: 'HOURS TO PEAK', value: '14', valueRef: registerEl('hoursVal') },
    ]
    status = { tone: 'alert', label: 'FLOOD WARNING' }
  } else if (scene === 5) {
    readouts = [
      { label: 'Doppler Radar', value: '51' },
      { label: 'Rain Gauge', value: '5000', unit: '' },
      { label: 'Streams', value: '3M+', unit: '' },
    ]
    status = { tone: 'ok', label: 'SENSOR ONLINE' }
  } else {
    readouts = [
      { label: 'ORBIT', value: '505', unit: 'km' },
      { label: 'SWATH', value: '290', unit: 'km' },
      { label: 'REVISIT', value: '5', unit: 'days' },
    ]
    status = { tone: 'ok', label: 'SENSOR ONLINE' }
  }

  return (
    <section className="section hydra" ref={sectionRef}>
      <HydraStage
        registerEl={registerEl}
        onCaptureReady={(hooks) => {
          captureRef.current = hooks.capture
          renderHooksRef.current = hooks
          // a refinement wave completed after the cached capture: refresh
          // the hidden still so a swap after a long park at the scene's
          // end shows the same frame as the live canvas (SCENES.md); never
          // while the still is displayed, bounded per session
          hooks.onTilesQuiet?.(() => {
            if (!cachedCapture || stillModeRef.current) return
            if (hydraProgress.value < 0.999) return
            if (stillRefreshesRef.current >= 3) return
            stillRefreshesRef.current += 1
            Promise.resolve(hooks.capture())
              .then((cap) => {
                if (cap && !stillModeRef.current) {
                  cachedCapture = cap
                  setStill(cap.url)
                  const im = new window.Image()
                  im.src = cap.url
                  im.decode().catch(() => {})
                }
              })
              .catch(() => {})
          })
          // test hook: recapture the still on demand so the harness can
          // freeze the idle loops and compare a same-phase still and live
          // frame (the fidelity assert is about compositing, not phase)
          if (import.meta.env.DEV) {
            window.__HYDRA_REFRESH_STILL__ = () =>
              Promise.resolve(hooks.capture()).then((cap) => {
                if (cap) {
                  cachedCapture = cap
                  setStill(cap.url)
                }
                return !!cap
              })
          }
        }}
      />
      {consoleMounted && <ConsoleFrame cascadeFired={cascadeFired} still={still} hoursToPeak={hoursToPeak} onReleaseChange={onConsoleRelease} />}

      <ProgressRail activeIndex={sceneIdx} tickRef={registerEl('tick')} rootRef={registerEl('rail')} />

      {/* 02 Rainfall */}
      <div className="hydra__beat">
        <div ref={registerEl('plate02Top')} data-beat="02-rainfall-top">
          <Scrim>
            <h2 className="type-h1">EVERY FLOOD STARTS AS RAINFALL.</h2>
          </Scrim>
        </div>
        <div ref={registerEl('plate02Btm')} data-beat="02-rainfall-btm">
          <Scrim>
            <h2 className="type-h1">WE START THERE TOO.</h2>
          </Scrim>
        </div>
      </div>

      {/* 03 Terrain */}
      <div className="hydra__beat">
        <div ref={registerEl('plate03Top')} data-beat="03-terrain-top">
          <Scrim>
            <h2 className="type-h1">THE TERRAIN KNOWS.</h2>
          </Scrim>
        </div>
        <div ref={registerEl('plate03Btm')} data-beat="03-terrain-btm">
          <Scrim>
            <h2 className="type-h1">WE LISTEN.</h2>
          </Scrim>
        </div>
      </div>

      {/* 04 Satellite */}
      <div className="hydra__beat">
        <div ref={registerEl('plate04Top')} data-beat="04-satellite-top">
          <Scrim>
            <h2 className="type-h1">ORBIT SEES THE WHOLE BASIN.</h2>
          </Scrim>
        </div>
        <div ref={registerEl('plate04Btm')} data-beat="04-satellite-btm">
          <Scrim>
            <h2 className="type-h1">EVERY PASS.</h2>
          </Scrim>
        </div>
      </div>

      {/* 05 Doppler radar */}
      <div className="hydra__beat">
        <div ref={registerEl('plate05Top')} data-beat="05-radar-top">
          <Scrim>
            <h2 className="type-h1">RADAR READS THE STORM.</h2>
          </Scrim>
        </div>
        <div ref={registerEl('plate05Btm')} data-beat="05-radar-btm">
          <Scrim>
            <h2 className="type-h1">BEFORE IT BREAKS.</h2>
          </Scrim>
        </div>
      </div>

      {/* 06 Rain gauge */}
      <div className="hydra__beat">
        <div ref={registerEl('plate06Top')} data-beat="06-gauge-top">
          <Scrim>
            <h2 className="type-h1">GAUGES COUNT EVERY DROP.</h2>
          </Scrim>
        </div>
        <div ref={registerEl('plate06Btm')} data-beat="06-gauge-btm">
          <Scrim>
            <h2 className="type-h1">GROUND TRUTH.</h2>
          </Scrim>
        </div>
      </div>

      {/* 07 Model */}
      <div className="hydra__beat">
        <div ref={registerEl('plate07Top')} data-beat="07-model-top">
          <Scrim>
            <h2 className="type-h1">ONE LIVING RIVER NETWORK.</h2>
          </Scrim>
        </div>
        <div ref={registerEl('plate07Btm')} data-beat="07-model-btm">
          <Scrim>
            <h2 className="type-h1">IT KNOWS WHERE THE WATER WILL GO.</h2>
          </Scrim>
        </div>
      </div>

      {/* 08 Warning */}
      <div className="hydra__beat">
        <div ref={registerEl('plate08Top')} data-beat="08-warning-top">
          <Scrim>
            <h2 className="type-h1">TWELVE HOURS EARLY.</h2>
          </Scrim>
        </div>
        <div ref={registerEl('plate08Btm')} data-beat="08-warning-btm">
          <Scrim>
            <h2 className="type-h1">TIME TO MOVE.</h2>
          </Scrim>
        </div>
      </div>

      <div className="hydra__panel" ref={registerEl('panel')}>
        <div className="hydra__panel-grid" ref={registerEl('panelGrid')}>
          <DataPanel readouts={readouts} status={status} />
        </div>
      </div>
    </section>
  )
}

import { celebrantSVG } from './celebrant.js'

/* ─────────────────────────────────────────────────────────────────────
   The stage is the product demo. Everything the app does on a tap —
   the jump, the turn, the landing, the roar — happens here in the
   browser, so the page never has to promise what a video would show.
   ───────────────────────────────────────────────────────────────── */

const STORE_KEY = 'suii-stats'
const MUTE_KEY = 'suii-muted'

export const readStats = () => {
  try { return { total: 0, best: 0, ...JSON.parse(localStorage.getItem(STORE_KEY) || '{}') } }
  catch { return { total: 0, best: 0 } }
}
const writeStats = stats => { try { localStorage.setItem(STORE_KEY, JSON.stringify(stats)) } catch { /* private mode */ } }

/* ── Sound ──────────────────────────────────────────────────────────
   Synthesised, not sampled: a rising whistle over a swelling band of
   filtered noise. Nothing is loaded, nothing is licensed, and the
   context is only created after a real tap. */
let audioCtx = null
let muted = (() => { try { return localStorage.getItem(MUTE_KEY) === '1' } catch { return false } })()

export const isMuted = () => muted
export const toggleMute = () => {
  muted = !muted
  try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0') } catch { /* private mode */ }
  return muted
}

function roar(intensity = 1) {
  if (muted) return
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)()
    if (audioCtx.state === 'suspended') audioCtx.resume()
  } catch { return }

  const ctx = audioCtx
  const now = ctx.currentTime
  const level = Math.min(1, 0.5 + intensity * 0.12)

  // Crowd: two seconds of noise pushed through a slowly opening band-pass.
  const frames = Math.floor(ctx.sampleRate * 1.6)
  const noise = ctx.createBuffer(1, frames, ctx.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * 0.6
  const crowd = ctx.createBufferSource()
  crowd.buffer = noise
  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.Q.value = 0.9
  band.frequency.setValueAtTime(420, now)
  band.frequency.linearRampToValueAtTime(1500, now + 0.5)
  band.frequency.linearRampToValueAtTime(700, now + 1.5)
  const crowdGain = ctx.createGain()
  crowdGain.gain.setValueAtTime(0.0001, now)
  crowdGain.gain.exponentialRampToValueAtTime(0.2 * level, now + 0.42)
  crowdGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55)
  crowd.connect(band).connect(crowdGain).connect(ctx.destination)
  crowd.start(now)
  crowd.stop(now + 1.6)

  // The shout: a vowel-ish sweep that lands with the boots.
  const osc = ctx.createOscillator()
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(190, now + 0.28)
  osc.frequency.exponentialRampToValueAtTime(320 + intensity * 14, now + 0.5)
  osc.frequency.exponentialRampToValueAtTime(150, now + 1.0)
  const vowel = ctx.createBiquadFilter()
  vowel.type = 'bandpass'
  vowel.Q.value = 5
  vowel.frequency.setValueAtTime(700, now + 0.28)
  vowel.frequency.linearRampToValueAtTime(1150, now + 0.62)
  const shoutGain = ctx.createGain()
  shoutGain.gain.setValueAtTime(0.0001, now + 0.28)
  shoutGain.gain.exponentialRampToValueAtTime(0.16 * level, now + 0.46)
  shoutGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05)
  osc.connect(vowel).connect(shoutGain).connect(ctx.destination)
  osc.start(now + 0.28)
  osc.stop(now + 1.1)

  // Landing thump.
  const thump = ctx.createOscillator()
  thump.type = 'sine'
  thump.frequency.setValueAtTime(120, now + 0.62)
  thump.frequency.exponentialRampToValueAtTime(42, now + 0.8)
  const thumpGain = ctx.createGain()
  thumpGain.gain.setValueAtTime(0.28 * level, now + 0.62)
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85)
  thump.connect(thumpGain).connect(ctx.destination)
  thump.start(now + 0.62)
  thump.stop(now + 0.9)
}

/* ── Markup ─────────────────────────────────────────────────────── */
export const stageMarkup = () => `
<div class="stage-wrap">
  <div class="phone">
    <div class="phone-screen">
      <div class="phone-notch"></div>
      <div class="stage" data-stage role="button" tabindex="0" aria-label="Tap to celebrate">
        <div class="stage-glow"></div>
        <div class="hud">
          <div class="hud-stat"><small>Total</small><b data-total>0</b></div>
          <div class="hud-stat combo right"><small>Combo</small><b><span class="x">×</span><span data-combo>1</span></b></div>
        </div>
        <div class="ring" data-ring></div>
        <div class="shout" data-shout>Suii!</div>
        <div class="shadow" data-shadow></div>
        <div class="celebrant" data-celebrant>${celebrantSVG()}</div>
        <p class="stage-hint">Tap the pitch</p>
      </div>
      <div class="phone-tabbar">
        <span class="on"><i>◎</i>Celebrate</span>
        <span><i>◈</i>Styles</span>
        <span><i>▤</i>Stats</span>
      </div>
    </div>
  </div>
  <p class="stage-caption">This is the real thing — <b>tap it</b>. The app does exactly this, offline, at 120fps.</p>
</div>`

/* ── Behaviour ──────────────────────────────────────────────────── */
export function mountStage(root, onStats) {
  const stage = root.querySelector('[data-stage]')
  if (!stage) return

  const celebrant = stage.querySelector('[data-celebrant]')
  const shadow = stage.querySelector('[data-shadow]')
  const shout = stage.querySelector('[data-shout]')
  const ring = stage.querySelector('[data-ring]')
  const totalEl = stage.querySelector('[data-total]')
  const comboEl = stage.querySelector('[data-combo]')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const stats = readStats()
  let combo = 0
  let comboTimer = 0
  let busy = false

  totalEl.textContent = stats.total
  onStats?.(stats)

  const sparks = Array.from({ length: 10 }, () => {
    const el = document.createElement('i')
    el.className = 'spark'
    stage.appendChild(el)
    return el
  })

  function burstSparks(intensity) {
    sparks.forEach((el, i) => {
      const angle = (Math.PI * (i + 0.5)) / sparks.length + Math.PI
      const distance = 70 + Math.random() * 60 + intensity * 6
      el.animate([
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance + 40}px)) scale(0)`, opacity: 0 },
      ], { duration: 620 + Math.random() * 220, delay: 560, easing: 'cubic-bezier(.15,.7,.35,1)' })
    })
  }

  function celebrate() {
    if (busy) return
    busy = true

    combo += 1
    clearTimeout(comboTimer)
    comboTimer = setTimeout(() => { combo = 0; comboEl.textContent = '1' }, 2600)

    stats.total += 1
    stats.best = Math.max(stats.best, combo)
    writeStats(stats)
    totalEl.textContent = stats.total
    comboEl.textContent = String(combo)
    onStats?.(stats)

    stage.classList.add('is-live')
    navigator.vibrate?.([12, 60, 26])
    roar(combo)

    if (reduced) {
      shout.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: 900 })
      setTimeout(() => { busy = false }, 900)
      return
    }

    // Crouch, launch, turn at the apex, land heavy, settle.
    celebrant.animate([
      { transform: 'translateY(0) scaleY(1) scaleX(1)' },
      { transform: 'translateY(7px) scaleY(.86) scaleX(1.08)', offset: .13 },
      { transform: 'translateY(-58px) scaleY(1.09) scaleX(.94) rotateY(90deg)', offset: .36 },
      { transform: 'translateY(-76px) scaleY(1.04) scaleX(.97) rotateY(180deg)', offset: .5 },
      { transform: 'translateY(-52px) scaleY(1.02) scaleX(.98) rotateY(270deg)', offset: .6 },
      { transform: 'translateY(0) scaleY(.8) scaleX(1.14) rotateY(360deg)', offset: .74 },
      { transform: 'translateY(0) scaleY(1.05) scaleX(.97) rotateY(360deg)', offset: .85 },
      { transform: 'translateY(0) scaleY(1) scaleX(1) rotateY(360deg)', offset: 1 },
    ], { duration: 1000, easing: 'cubic-bezier(.25,.7,.3,1)' })

    shadow.animate([
      { transform: 'scale(1)', opacity: .55 },
      { transform: 'scale(.55)', opacity: .22, offset: .5 },
      { transform: 'scale(1.25)', opacity: .6, offset: .74 },
      { transform: 'scale(1)', opacity: .55 },
    ], { duration: 1000, easing: 'cubic-bezier(.25,.7,.3,1)' })

    // The shockwave leaves the boots the instant they hit the turf.
    ring.animate([
      { transform: 'translate(-50%,-50%) scale(.2)', opacity: .9, borderWidth: '3px' },
      { transform: 'translate(-50%,-50%) scale(4.2)', opacity: 0, borderWidth: '1px' },
    ], { duration: 780, delay: 560, easing: 'cubic-bezier(.1,.7,.3,1)' })

    shout.animate([
      { transform: 'translate(-50%,-50%) scale(.4) rotate(-6deg)', opacity: 0 },
      { transform: `translate(-50%,-50%) scale(${1 + Math.min(combo, 8) * 0.06}) rotate(-2deg)`, opacity: 1, offset: .18 },
      { transform: `translate(-50%,-50%) scale(${1 + Math.min(combo, 8) * 0.06}) rotate(-2deg)`, opacity: 1, offset: .6 },
      { transform: 'translate(-50%,-64%) scale(1.05)', opacity: 0 },
    ], { duration: 1100, delay: 540, easing: 'cubic-bezier(.2,.8,.2,1)' })

    // A short kick of the whole screen, so the landing has weight.
    stage.animate([
      { transform: 'translate(0,0)' },
      { transform: 'translate(2px,4px)', offset: .3 },
      { transform: 'translate(-2px,-2px)', offset: .6 },
      { transform: 'translate(0,0)' },
    ], { duration: 260, delay: 560, easing: 'ease-out' })

    burstSparks(combo)
    setTimeout(() => { busy = false }, 620)
  }

  stage.addEventListener('pointerdown', celebrate)
  stage.addEventListener('keydown', event => {
    if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); celebrate() }
  })
}

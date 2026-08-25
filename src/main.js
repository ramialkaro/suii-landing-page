import './style.css'
import { stageMarkup, mountStage, isMuted, toggleMute } from './stage.js'
import { celebrantSVG } from './celebrant.js'

const CONTACT = 'hello@rami-alkaro.com'
const LANG_KEY = 'suii-lang'
let locale = (() => { try { return localStorage.getItem(LANG_KEY) || 'en' } catch { return 'en' } })()

/* ── Arabic ─────────────────────────────────────────────────────────
   Longest-first replacement over the rendered text, the same approach
   used across the other sites here. Cheap, and it keeps the markup
   free of translation plumbing. */
const ar = {
  'Skip to content': 'انتقل إلى المحتوى',
  'Suii home': 'الصفحة الرئيسية لـ Suii',
  'Open menu': 'افتح القائمة',
  'Switch language': 'تغيير اللغة',
  'Mute sound': 'كتم الصوت',
  'Unmute sound': 'تشغيل الصوت',
  'The app': 'التطبيق',
  'Styles': 'الأنماط',
  'How it works': 'كيف يعمل',
  'Privacy': 'الخصوصية',
  'Support': 'الدعم',
  'Terms': 'الشروط',
  'Get Suii': 'حمّل Suii',
  'Notify me': 'أعلمني',
  'Coming soon to iPhone and Android': 'قريباً على iPhone و Android',
  'Tap.': 'المس.',
  'Jump.': 'اقفز.',
  'Suii.': 'سوووي.',
  'One tap and your phone becomes a stadium. The jump, the turn, the landing, the roar — the whole celebration, every time, in under a second.': 'لمسة واحدة ويتحوّل هاتفك إلى ملعب. القفزة، الالتفافة، الهبوط، الهتاف — الاحتفال كاملاً، في أقل من ثانية.',
  'Try it right here': 'جرّبه من هنا',
  'No account': 'بدون حساب',
  'Works offline': 'يعمل دون إنترنت',
  'No tracking, ever': 'بدون تتبّع، أبداً',
  'Tap the pitch': 'المس الملعب',
  'Total': 'المجموع',
  'Combo': 'التتابع',
  'Celebrate': 'احتفل',
  'Stats': 'الإحصاءات',
  'This is the real thing — ': 'هذا هو التطبيق فعلاً — ',
  'tap it': 'المسه',
  '. The app does exactly this, offline, at 120fps.': '. التطبيق يفعل هذا تماماً، دون إنترنت، بسلاسة 120 إطاراً.',
  'Built for the moment': 'مصمّم للحظة',
  'One tap.': 'لمسة واحدة.',
  'Full stadium.': 'ملعب كامل.',
  'Everything you need for the celebration, and nothing you don’t. No feed, no login, no waiting.': 'كل ما تحتاجه للاحتفال، ولا شيء زائد. بلا موجز، بلا تسجيل دخول، بلا انتظار.',
  'The signature move': 'الحركة المميزة',
  'Crouch, launch, turn at the apex, land heavy. Hand-animated frame by frame — not a looping video.': 'انحناء، انطلاق، التفاف في الأعلى، هبوط قوي. حركة مرسومة إطاراً بإطار — وليست فيديو مكرراً.',
  'The roar': 'الهتاف',
  'A crowd that swells with your combo, synthesised live on the device. Nothing to download, nothing to stream.': 'هتاف يتصاعد مع تتابعك، يُولَّد مباشرة على جهازك. لا شيء لتحميله، ولا شيء للبث.',
  'Combo streaks': 'سلاسل التتابع',
  'Keep tapping and the celebration grows louder and bigger. Your longest streak is kept on the device.': 'واصل اللمس ويصبح الاحتفال أعلى وأكبر. أطول سلسلة لك تُحفظ على جهازك.',
  'Three seconds to your first Suii': 'ثلاث ثوانٍ حتى أول احتفال',
  'Open the app': 'افتح التطبيق',
  'No sign-up, no onboarding carousel, no permission wall. It opens on the pitch.': 'بلا تسجيل، بلا شاشات تعريف، بلا أذونات. يفتح مباشرة على الملعب.',
  'Tap anywhere': 'المس في أي مكان',
  'The whole screen is the button. Tap, hold a rhythm, build a combo.': 'الشاشة كلها زر. المس، حافظ على الإيقاع، وابنِ تتابعاً.',
  'Pick your style': 'اختر نمطك',
  'Unlock new kits and celebration variants as your total climbs.': 'افتح أطقماً وأنماط احتفال جديدة كلما ارتفع مجموعك.',
  'Kits': 'الأطقم',
  'A kit for every night.': 'طقم لكل ليلة.',
  'Free styles to start with, more unlocked by the celebrations you rack up.': 'أنماط مجانية للبداية، والمزيد يُفتح مع الاحتفالات التي تجمعها.',
  'Home': 'الأساسي',
  'Away': 'الخارجي',
  'Night': 'الليلي',
  'Champion': 'البطل',
  'Free': 'مجاني',
  'Unlocked at 100': 'يُفتح عند ١٠٠',
  'Unlocked at 500': 'يُفتح عند ٥٠٠',
  'frames of hand-tuned animation': 'إطاراً من الحركة المضبوطة يدوياً',
  'ms from tap to roar': 'ملّي ثانية من اللمسة إلى الهتاف',
  'accounts required': 'حسابات مطلوبة',
  'bytes of your data collected': 'بايت من بياناتك تُجمع',
  'Nothing leaves your phone': 'لا شيء يغادر هاتفك',
  'Suii has no accounts, no analytics and no network calls. Your total and your longest streak live on your device and nowhere else. Delete the app and they are gone.': 'لا يحتوي Suii على حسابات ولا تحليلات ولا اتصالات بالشبكة. مجموعك وأطول سلسلة لديك يبقيان على جهازك فقط. احذف التطبيق وتختفي معه.',
  'Read the privacy policy': 'اقرأ سياسة الخصوصية',
  'Go on.': 'هيا.',
  'Make some noise.': 'أطلق العنان.',
  'Suii lands on the App Store and Google Play soon. Leave your email and you will hear about it on day one — nothing else, ever.': 'سيصل Suii إلى App Store و Google Play قريباً. اترك بريدك وستعرف في اليوم الأول — ولا شيء غير ذلك، أبداً.',
  'App Store': 'App Store',
  'Google Play': 'Google Play',
  'Coming soon': 'قريباً',
  'The celebration app. One tap, full stadium, nothing tracked.': 'تطبيق الاحتفال. لمسة واحدة، ملعب كامل، بلا تتبّع.',
  'Product': 'المنتج',
  'Company': 'الشركة',
  'Legal': 'قانوني',
  'Contact': 'تواصل',
  'All rights reserved.': 'جميع الحقوق محفوظة.',
  'Made in Finland.': 'صُنع في فنلندا.',
  'Not affiliated with, endorsed by or connected to any football club, league or player.': 'غير مرتبط بأي نادٍ أو دوري أو لاعب كرة قدم، ولا معتمد من أي منهم.',
}

const translatePage = () => {
  document.documentElement.lang = locale
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
  if (locale !== 'ar') return
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const entries = Object.entries(ar).sort((a, b) => b[0].length - a[0].length)
  while (walker.nextNode()) {
    const node = walker.currentNode
    node.nodeValue = entries.reduce((value, [en, arabic]) => value.replaceAll(en, arabic), node.nodeValue)
  }
  document.querySelectorAll('[aria-label]').forEach(el => {
    const label = el.getAttribute('aria-label')
    if (ar[label]) el.setAttribute('aria-label', ar[label])
  })
  document.querySelectorAll('[placeholder]').forEach(el => {
    const text = el.getAttribute('placeholder')
    if (ar[text]) el.setAttribute('placeholder', ar[text])
  })
}

/* ── Icons ──────────────────────────────────────────────────────── */
const icons = {
  move: '<svg viewBox="0 0 24 24"><path d="M13.5 4.5a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0ZM7.5 21l2-6.5 2.5 2.2.8 4.3M6.5 11.4l3.4-2.6 3 1.8 3.1 1.2 1.2-2.2"/></svg>',
  sound: '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4Z"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.4 6.4a8 8 0 0 1 0 11.2"/></svg>',
  streak: '<svg viewBox="0 0 24 24"><path d="M13 2 5.5 13H11l-1 9 7.5-11H12Z"/></svg>',
  offline: '<svg viewBox="0 0 24 24"><path d="M12 20.5c-4.4-1.6-7.2-5.4-7.2-10V6l7.2-3.4L19.2 6v4.5c0 4.6-2.8 8.4-7.2 10Z"/><path d="m9 11.8 2.1 2.1 3.8-4.1"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12.6 4.3 4.3L19 7.2"/></svg>',
  soundOn: '<svg viewBox="0 0 24 24"><path d="M4 9.4h3.3L12 5.4v13.2l-4.7-4H4Z"/><path d="M15.4 9.2a4.1 4.1 0 0 1 0 5.6M18.2 6.6a8 8 0 0 1 0 10.8"/></svg>',
  soundOff: '<svg viewBox="0 0 24 24"><path d="M4 9.4h3.3L12 5.4v13.2l-4.7-4H4Z"/><path d="m16 9.6 5 4.8M21 9.6l-5 4.8"/></svg>',
  apple: '<svg viewBox="0 0 24 24"><path d="M17.05 12.54c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.81 0-2.06-.92-3.39-.9-1.74.03-3.35 1.01-4.25 2.57-1.81 3.14-.46 7.79 1.3 10.34.86 1.25 1.89 2.65 3.24 2.6 1.3-.05 1.79-.84 3.36-.84s2.01.84 3.38.81c1.4-.02 2.28-1.27 3.13-2.53.99-1.45 1.39-2.86 1.42-2.93-.03-.01-2.72-1.04-2.72-4.11ZM14.5 4.9c.71-.87 1.2-2.08 1.06-3.28-1.03.04-2.28.69-3.02 1.55-.66.77-1.24 2-1.08 3.17 1.15.09 2.33-.58 3.04-1.44Z"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1 9.4-9.4v-.2L3.7 2.9l-.1-.7Zm12.2 6.3L13.1 11l2.7 2.5 3.2-1.8c.9-.5.9-1.4 0-1.9l-3.2-1.8v.5Zm-2.7 2.5L4 20.9c.3.3.8.4 1.4.1l9.4-5.3-2.7-2.7Zm0-1.9 2.7-2.7L6.4 2.9c-.6-.3-1.1-.3-1.4.1l8.1 8.1Z"/></svg>',
}

/* ── Content ────────────────────────────────────────────────────── */
const navigation = [
  ['/', 'The app'],
  ['/#styles', 'Styles'],
  ['/#how', 'How it works'],
  ['/support', 'Support'],
]

const features = [
  ['move', 'The signature move', 'Crouch, launch, turn at the apex, land heavy. Hand-animated frame by frame — not a looping video.'],
  ['sound', 'The roar', 'A crowd that swells with your combo, synthesised live on the device. Nothing to download, nothing to stream.'],
  ['streak', 'Combo streaks', 'Keep tapping and the celebration grows louder and bigger. Your longest streak is kept on the device.'],
]

const steps = [
  ['Open the app', 'No sign-up, no onboarding carousel, no permission wall. It opens on the pitch.'],
  ['Tap anywhere', 'The whole screen is the button. Tap, hold a rhythm, build a combo.'],
  ['Pick your style', 'Unlock new kits and celebration variants as your total climbs.'],
]

const styles = [
  ['Home', 'Free', '#f5c518', 'rgba(245,197,24,.3)', false],
  ['Away', 'Free', '#e8eef8', 'rgba(232,238,248,.22)', false],
  ['Night', 'Unlocked at 100', '#7c6cff', 'rgba(124,108,255,.3)', true],
  ['Champion', 'Unlocked at 500', '#1fd67a', 'rgba(31,214,122,.28)', true],
]

const stats = [
  ['64', 'frames of hand-tuned animation'],
  ['80', 'ms from tap to roar'],
  ['0', 'accounts required'],
  ['0', 'bytes of your data collected'],
]

const routeCopy = {
  '/privacy': ['Privacy', 'Nothing leaves your phone.', 'Suii has no accounts, no analytics, and no network calls at all.'],
  '/terms': ['Legal', 'Terms of use', 'The short version of the rules for using Suii.'],
  '/support': ['Support', 'Something not working?', 'One person builds Suii, and that person answers the email.'],
}

/* ── Chrome ─────────────────────────────────────────────────────── */
const navLinks = () => {
  const here = window.location.pathname.replace(/\/$/, '') || '/'
  return navigation.map(([href, label]) => {
    const active = href === here
    return `<a href="${href}"${active ? ' class="active" aria-current="page"' : ''}>${label}</a>`
  }).join('')
}

const header = () => `
<header class="site-header">
  <div class="nav-shell">
    <div style="display:flex;align-items:center">
      <a class="wordmark" href="/" aria-label="Suii home"><i></i>Suii</a>
      <nav class="desktop-nav">${navLinks()}</nav>
    </div>
    <div class="nav-actions">
      <button class="lang-toggle${isMuted() ? ' is-muted' : ''}" data-sound aria-label="${isMuted() ? 'Unmute sound' : 'Mute sound'}">${isMuted() ? icons.soundOff : icons.soundOn}</button>
      <button class="lang-toggle" data-lang aria-label="Switch language">${locale === 'en' ? 'ع' : 'EN'}</button>
      <div class="nav-cta"><a class="button small" href="/#get">Get Suii</a></div>
      <button class="menu-button" data-menu aria-expanded="false" aria-label="Open menu"><span></span><span></span></button>
    </div>
  </div>
  <nav class="mobile-nav" data-mobile-nav hidden>
    ${navLinks()}
    <div class="mobile-support">
      <a href="/privacy">Privacy</a><a href="/terms">Terms</a>
    </div>
  </nav>
</header>`

const footer = () => `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div>
        <a class="wordmark" href="/"><i></i>Suii</a>
        <p>The celebration app. One tap, full stadium, nothing tracked.</p>
      </div>
      <div><b>Product</b><a href="/#how">How it works</a><a href="/#styles">Styles</a><a href="/#get">Get Suii</a></div>
      <div><b>Support</b><a href="/support">Support</a><a href="mailto:${CONTACT}">${CONTACT}</a></div>
      <div><b>Legal</b><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} Rami Al-Karo. All rights reserved. Made in Finland.</span>
      <span>Not affiliated with, endorsed by or connected to any football club, league or player.</span>
    </div>
  </div>
</footer>`

/* ── Homepage ───────────────────────────────────────────────────── */
const homepage = () => `
<main id="main">
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">Coming soon to iPhone and Android</span>
        <h1>Tap.<br/>Jump.<br/><em>Suii.</em></h1>
        <p>One tap and your phone becomes a stadium. The jump, the turn, the landing, the roar — the whole celebration, every time, in under a second.</p>
        <div class="hero-actions">
          <a class="button" href="/#get">Get Suii</a>
          <a class="text-link" href="/#how">Try it right here <span>→</span></a>
        </div>
        <div class="trust">
          <span>${icons.check} No account</span>
          <span>${icons.offline} Works offline</span>
          <span>${icons.check} No tracking, ever</span>
        </div>
      </div>
      ${stageMarkup()}
    </div>
  </section>

  <section class="section container reveal" id="how">
    <div class="center-heading">
      <span class="eyebrow">Built for the moment</span>
      <h2>One tap.<br/><em>Full stadium.</em></h2>
      <p>Everything you need for the celebration, and nothing you don’t. No feed, no login, no waiting.</p>
    </div>
    <div class="feature-grid">
      ${features.map(([icon, title, body]) => `
      <article class="feature">
        <div class="feature-icon">${icons[icon]}</div>
        <h3>${title}</h3>
        <p>${body}</p>
      </article>`).join('')}
    </div>
    <div class="steps">
      ${steps.map(([title, body], i) => `
      <article class="step">
        <b>0${i + 1}</b>
        <h3>${title}</h3>
        <p>${body}</p>
      </article>`).join('')}
    </div>
  </section>

  <section class="section styles reveal" id="styles">
    <div class="container">
      <div class="center-heading">
        <span class="eyebrow">Kits</span>
        <h2>A kit for <em>every night.</em></h2>
        <p>Free styles to start with, more unlocked by the celebrations you rack up.</p>
      </div>
      <div class="style-grid">
        ${styles.map(([name, note, solid, tint, locked]) => `
        <article class="style-card${locked ? ' locked' : ''}" style="--tint:${tint};--tint-solid:${solid}">
          ${locked ? '<span class="lock">Locked</span>' : ''}
          <figure>${celebrantSVG()}</figure>
          <b>${name}</b><small>${note}</small>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="stat-band reveal">
    <div class="container">
      ${stats.map(([value, label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('')}
    </div>
  </section>

  <section class="section container reveal">
    <div class="privacy-grid">
      <div class="lock">${icons.offline}</div>
      <div>
        <h2>Nothing leaves your phone</h2>
        <p>Suii has no accounts, no analytics and no network calls. Your total and your longest streak live on your device and nowhere else. Delete the app and they are gone.</p>
        <a href="/privacy">Read the privacy policy →</a>
      </div>
    </div>
  </section>

  <section class="container" id="get">
    <div class="final-cta reveal">
      <div>
        <h2>Go on.<br/><em>Make some noise.</em></h2>
        <p>Suii lands on the App Store and Google Play soon. Leave your email and you will hear about it on day one — nothing else, ever.</p>
        <div class="store-row">
          <a class="store-badge" href="mailto:${CONTACT}?subject=Suii%20—%20notify%20me%20(App%20Store)">${icons.apple}<span><small>Coming soon</small><b>App Store</b></span></a>
          <a class="store-badge" href="mailto:${CONTACT}?subject=Suii%20—%20notify%20me%20(Google%20Play)">${icons.play}<span><small>Coming soon</small><b>Google Play</b></span></a>
        </div>
      </div>
    </div>
  </section>
</main>`

/* ── Inner pages ────────────────────────────────────────────────── */
const innerPage = path => {
  const [eyebrow, title, lede] = routeCopy[path]
  return `
<main id="main" class="inner-main">
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">${eyebrow}</span>
      <h1>${title}</h1>
      <p>${lede}</p>
    </div>
  </section>
  <section class="container"><div class="prose">${pageBody[path]()}</div></section>
</main>`
}

const pageBody = {
  '/privacy': () => `
    <p class="meta">Last updated 25 August 2026. Applies to the Suii mobile app and this website.</p>
    <h2>The short version</h2>
    <p>Suii collects nothing. There is no account, no analytics SDK, no advertising SDK, no crash reporter and no server. The app makes no network requests at all — it works with the phone in airplane mode.</p>
    <h2>What stays on your device</h2>
    <ul>
      <li>Your total number of celebrations.</li>
      <li>Your longest combo streak.</li>
      <li>Which celebration style you last selected, and which ones you have unlocked.</li>
      <li>Whether sound and haptics are switched on.</li>
    </ul>
    <p>All of it is written to the phone's own local storage. None of it is transmitted anywhere, and deleting the app deletes it.</p>
    <h2>This website</h2>
    <p>The site stores your language choice and the celebration counter from the demo in your browser's local storage so the page remembers them. There is no analytics script and no advertising script on this site. The hosting provider keeps standard server access logs, which we do not use to build any profile of you.</p>
    <h2>Children</h2>
    <p>Suii is suitable for all ages and collects no personal information from anyone, including children under 13.</p>
    <h2>Changes and contact</h2>
    <p>If this policy ever changes, the date at the top changes with it. Questions go to <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>`,

  '/terms': () => `
    <p class="meta">Last updated 25 August 2026.</p>
    <h2>Using Suii</h2>
    <p>Suii is provided as-is for personal, non-commercial entertainment. You may use it as much as you like. You may not resell it, redistribute it, or extract its assets for use in another product.</p>
    <h2>No affiliation</h2>
    <p>Suii is an independent app. It is not affiliated with, endorsed by, sponsored by or connected to any football club, league, federation, broadcaster or player. All artwork, animation and audio in the app are original works created for it, and no real person's name, likeness, image or voice is used.</p>
    <h2>Purchases</h2>
    <p>If in-app purchases are offered, they are processed by Apple or Google under their own terms. Refunds are handled by the store you bought from, not by us.</p>
    <h2>Liability</h2>
    <p>Suii is provided without warranty of any kind. To the maximum extent permitted by law, we are not liable for any damages arising from your use of it.</p>
    <h2>Governing law</h2>
    <p>These terms are governed by the laws of Finland.</p>
    <h2>Contact</h2>
    <p><a href="mailto:${CONTACT}">${CONTACT}</a></p>`,

  '/support': () => `
    <div class="support-grid">
      <div class="support-card">
        <h3>Email</h3>
        <p>Bugs, feature ideas, or a device that misbehaves. Replies usually land within two working days.</p>
        <a href="mailto:${CONTACT}?subject=Suii%20support">${CONTACT} →</a>
      </div>
      <div class="support-card">
        <h3>No sound?</h3>
        <p>Check the mute switch on your phone, then the sound toggle inside the app. On iPhone, the silent switch mutes Suii by design.</p>
      </div>
      <div class="support-card">
        <h3>Lost your stats?</h3>
        <p>Totals are stored only on the device. Reinstalling the app or switching phones starts the count from zero — there is no account to restore from.</p>
      </div>
      <div class="support-card">
        <h3>Refunds</h3>
        <p>Purchases are handled by Apple and Google. Request a refund through the store you bought from and it will be processed there.</p>
      </div>
    </div>`,
}

/* ── Render + bind ──────────────────────────────────────────────── */
function render() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const known = routeCopy[path] ? path : '/'
  document.querySelector('#app').innerHTML = header() + (known === '/' ? homepage() : innerPage(known)) + footer()
  document.title = known === '/' ? 'Suii — Tap. Jump. Suii.' : `Suii — ${routeCopy[known][1]}`
  translatePage()
  bind()
  if (known === '/') mountStage(document, () => {})
}

// Registered once, outside bind(), so re-renders never stack listeners.
let setMenu = () => {}
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false) })
window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) setMenu(false) })

function bind() {
  const nav = document.querySelector('[data-mobile-nav]')
  const menuButton = document.querySelector('[data-menu]')
  setMenu = open => {
    if (!nav || !menuButton) return
    nav.hidden = !open
    menuButton.setAttribute('aria-expanded', String(open))
    document.body.classList.toggle('nav-open', open)
  }
  setMenu(false)
  menuButton?.addEventListener('click', () => setMenu(nav.hidden))

  document.querySelector('[data-lang]')?.addEventListener('click', () => {
    locale = locale === 'en' ? 'ar' : 'en'
    try { localStorage.setItem(LANG_KEY, locale) } catch { /* private mode */ }
    render()
  })

  document.querySelector('[data-sound]')?.addEventListener('click', event => {
    const nowMuted = toggleMute()
    event.currentTarget.innerHTML = nowMuted ? icons.soundOff : icons.soundOn
    event.currentTarget.classList.toggle('is-muted', nowMuted)
    event.currentTarget.setAttribute('aria-label', nowMuted ? 'Unmute sound' : 'Mute sound')
  })

  document.querySelectorAll('a[href^="/"]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    const href = link.getAttribute('href')
    const [target, hash] = href.split('#')
    const path = (target || '/').replace(/\/$/, '') || '/'
    const here = window.location.pathname.replace(/\/$/, '') || '/'
    event.preventDefault()
    setMenu(false)
    if (path !== here) {
      history.pushState({}, '', href)
      render()
      if (!hash) window.scrollTo(0, 0)
    } else if (hash) {
      history.replaceState({}, '', href)
    }
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else window.scrollTo(0, 0)
  }))

  // Sections arrive as you reach them; the header CTA arrives once the
  // in-page one has gone.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) } })
  }, { rootMargin: '0px 0px -12% 0px' })
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

  const heroCta = document.querySelector('.hero-actions .button')
  const siteHeader = document.querySelector('.site-header')
  if (heroCta && siteHeader) {
    const ctaWatcher = new IntersectionObserver(([entry]) => {
      siteHeader.classList.toggle('show-cta', !entry.isIntersecting)
    }, { rootMargin: '-80px 0px 0px 0px' })
    ctaWatcher.observe(heroCta)
  } else {
    siteHeader?.classList.add('show-cta')
  }
}

document.documentElement.classList.add('js')
window.addEventListener('popstate', render)
render()

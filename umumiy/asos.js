// Umumiy: paydo bo'lish, "hozir ochiq" holati, til almashtirish, xabar tayyorlash
const H = document.documentElement
H.classList.add('js')
const kuzat = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('bor'); kuzat.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
document.querySelectorAll('.kor').forEach((e) => kuzat.observe(e))

export const til = () => H.lang
const SOZ = {
  uz: { o: 'Hozir ochiq', g: 'gacha', y: 'Hozir yopiq', d: 'da ochiladi', k: 'Kecha-yu kunduz ochiq', n: 'Nusxa olindi' },
  ru: { o: 'Сейчас открыто', g: '', y: 'Сейчас закрыто', d: '', k: 'Открыто круглосуточно', n: 'Скопировано' },
  en: { o: 'Open now', g: '', y: 'Closed now', d: '', k: 'Open 24 hours', n: 'Copied' },
}
const min = (s) => { const [h, m] = s.split(':'); return h * 60 + +m }
const soat = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
// jadval: 0 = yakshanba ... 6 = shanba; "10:00-26:00" = ertasi 02:00 gacha; "" = dam
export function ishHolati(jadval, hozir = new Date()) {
  const t = new Date(hozir.getTime() + 5 * 3600e3), kun = t.getUTCDay(), m = t.getUTCHours() * 60 + t.getUTCMinutes()
  const ol = (k) => (jadval[(k + 7) % 7] || '').split('-').filter(Boolean).map(min)
  const kecha = ol(kun - 1), bugun = ol(kun)
  if (kecha.length && m < kecha[1] - 1440) return { ochiq: true, vaqt: soat(kecha[1]) }
  if (bugun.length && m >= bugun[0] && m < bugun[1]) return { ochiq: true, vaqt: soat(bugun[1]) }
  for (let i = 0; i < 8; i++) { const k = ol(kun + i); if (k.length && (i || m < k[0])) return { ochiq: false, vaqt: soat(k[0]) } }
  return { ochiq: false, vaqt: '' }
}
function holatlar() {
  const s = SOZ[til()] || SOZ.uz
  document.querySelectorAll('[data-ish]').forEach((e) => {
    e.classList.add('holat')
    if (e.dataset.ish === '24') { e.textContent = s.k; e.classList.add('ochiq'); return }
    const h = ishHolati(JSON.parse(e.dataset.ish))
    e.classList.toggle('ochiq', h.ochiq); e.classList.toggle('yopiq', !h.ochiq)
    e.textContent = h.ochiq ? `${s.o} · ${h.vaqt} ${s.g}`.trim() : `${s.y} · ${h.vaqt} ${s.d}`.trim()
  })
}
holatlar(); setInterval(holatlar, 60000)

// Til: matni o'zbekcha, tarjimasi data-en / data-ru da
const matnli = [...document.querySelectorAll('[data-en],[data-ru]')]
matnli.forEach((e) => { e.dataset.uz = e.innerHTML })
export function tilQoy(t) {
  H.lang = t
  matnli.forEach((e) => { e.innerHTML = e.dataset[t] || e.dataset.uz })
  document.querySelectorAll('.til button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.til === t))
  holatlar()
  dispatchEvent(new Event('til'))
}
document.querySelectorAll('.til button').forEach((b) => b.addEventListener('click', () => tilQoy(b.dataset.til)))

// Xabar bloki: matnni ko'rsatadi, SMS va nusxa tugmalarini bog'laydi
export function xabar(quti, matn) {
  const m = quti.querySelector('[data-matn]'), sms = quti.querySelector('[data-sms]'), nus = quti.querySelector('[data-nusxa]')
  if (m) m.textContent = matn
  if (sms) sms.href = `sms:${sms.dataset.sms}?&body=${encodeURIComponent(matn)}` // ?& iPhone va Androidda ham ishlaydi
  if (nus) nus.onclick = async () => {
    const asl = nus.dataset.asl || (nus.dataset.asl = nus.textContent)
    try { await navigator.clipboard.writeText(matn) } catch {
      const t = document.createElement('textarea'); t.value = matn; document.body.append(t); t.select(); document.execCommand('copy'); t.remove()
    }
    nus.textContent = (SOZ[til()] || SOZ.uz).n
    setTimeout(() => { nus.textContent = asl; delete nus.dataset.asl }, 1600)
  }
}

// Harakat: video faqat ko'ringanda yuklanadi va o'ynaydi; aylantirish 0..1 songa aylanadi
export const sokin = matchMedia('(prefers-reduced-motion:reduce)').matches
export const qis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const yumshoq = (v) => { const t = qis(v); return t * t * (3 - 2 * t) }
if (!sokin) {
  const v = new IntersectionObserver((es) => es.forEach(({ target: e, isIntersecting: b }) => {
    if (!b) return e.pause()
    if (!e.src) e.src = e.dataset.src
    e.play().catch(() => {}) // tejash rejimida o'ynamasa, surati qoladi
  }), { rootMargin: '25% 0px' })
  document.querySelectorAll('video[data-src]').forEach((e) => v.observe(e))
}
// Baland bo'lim ichida yopishib turgan sahna: fn(0..1), qiymat orqasidan silliq yetib boradi
export function aylan(sek, fn) {
  let p = -1, ish = 0, eski = 0
  const maqsad = () => { const r = sek.getBoundingClientRect(); return qis(-r.top / Math.max(1, r.height - innerHeight)) }
  const qadam = (t) => {
    const m = maqsad(), f = m - p
    p = sokin || p < 0 || Math.abs(f) < .0005 ? m : p + f * (1 - Math.exp(-(eski ? t - eski : 16) / 110)) // kadr tezligiga bog'liq emas
    fn(p); eski = p === m ? 0 : t; ish = p === m ? 0 : requestAnimationFrame(qadam)
  }
  const tur = () => { if (!ish) ish = requestAnimationFrame(qadam) }
  addEventListener('scroll', tur, { passive: true }); addEventListener('resize', tur); tur()
}

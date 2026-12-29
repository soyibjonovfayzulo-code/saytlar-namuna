import { xabar, aylan, qis, yumshoq } from '../umumiy/asos.js'

// Burger yig'ilgan turadi, aylantirsa qatlamlari suratdagi joyiga ochiladi, oxirida yana yopiladi
const YOPIQ = [-25, -13, -1.8, 11, 24, 33] // har qatlamning yig'ilgan holatdagi siljishi, balandlikka nisbatan %
const quti = document.getElementById('burger'), qat = [...quti.children], li = [...document.querySelectorAll('.qatlar li')], mat = document.querySelector('.st-matn')
const MARKAZ = [13, 27, 40, 54, 66, 80] // yozuvlar turadigan balandlik, %
aylan(document.querySelector('.qulash'), (p) => {
  const o = yumshoq((p - .1) / .42) * (1 - yumshoq((p - .82) / .16)), tor = innerWidth < 820
  qat.forEach((e, i) => { e.style.transform = `translateY(${YOPIQ[i] * (1 - o)}%)` })
  quti.style.transform = `translate(-50%,-50%) rotate(${(p - .5) * 5}deg) scale(${1.12 - o * .12})`
  quti.style.setProperty('--soya', 25 * (1 - o))
  mat.style.opacity = tor ? 1 - qis((p - .06) * 9) : 1
  li.forEach((e, i) => { e.style.top = MARKAZ[i] + '%'; e.style.opacity = qis((o - .75) * 4) })
})

// Yig'ish
const NOM = { kotlet: ['Mol go‘shti kotleti', '#4a2413', '#fff'], pishloq: ['Pishloq', '#ffb319', '#1d0f08'], salat: ['Salat bargi', '#8cc63f', '#1d0f08'], pomidor: ['Pomidor', '#ff8a78', '#1d0f08'], piyoz: ['Qizil piyoz', '#e9a5cd', '#1d0f08'], bodring: ['Tuzlangan bodring', '#c5dc7d', '#1d0f08'] }
const tan = document.getElementById('tanlov'), OXIR = 8; let toplam = ['kotlet', 'pishloq', 'pomidor', 'salat'], chiz = () => {}
for (const k in NOM) { const b = document.createElement('button'); b.type = 'button'; b.textContent = NOM[k][0]; b.style.setProperty('--c', NOM[k][1]); b.style.setProperty('--m', NOM[k][2]); b.onclick = () => { if (toplam.length < OXIR) { toplam = [...toplam, k]; yangi() } }; tan.append(b) }
function yangi() {
  for (const b of tan.children) b.disabled = toplam.length >= OXIR
  const soni = toplam.reduce((a, k) => ({ ...a, [k]: (a[k] || 0) + 1 }), {})
  const r = Object.entries(soni).map(([k, n]) => NOM[k][0].toLowerCase() + (n > 1 ? ` x${n}` : '')).join(', ')
  xabar(document.getElementById('xabar'), r ? `Salom! Menga burger: ${r}. Narxi qancha va qachon tayyor bo‘ladi?` : 'Avval kamida bitta qatlam qo‘shing.')
  chiz()
}
document.getElementById('olib').onclick = () => { toplam = toplam.slice(0, -1); yangi() }
document.getElementById('boshidan').onclick = () => { toplam = []; yangi() }
const yig = document.getElementById('yigma')
const qism = (k) => { const i = new Image(); i.src = `rasm/qatlam/${k}.webp`; i.alt = ''; i.className = 'tushyapti'; return i }
const past = qism('past'), tepa = qism('non'); yig.append(past, tepa)
let bor = []
chiz = () => {
  while (bor.length > toplam.length || bor.some((q, i) => q.k !== toplam[i])) bor.pop().e.remove()
  for (let i = bor.length; i < toplam.length; i++) { const e = qism(toplam[i]); tepa.before(e); bor = [...bor, { k: toplam[i], e }] }
  yig.offsetWidth // yangi qatlam yuqoridan tushib kelishi uchun
  const n = bor.length, QAD = Math.min(7.5, 40 / n), asos = 26 - n * QAD / 2 + 8
  ;[past, ...bor.map((q) => q.e), tepa].forEach((e, i) => { e.classList.remove('tushyapti'); e.style.zIndex = i; e.style.bottom = `${asos + i * QAD + (i > n ? 1 : 0)}%` })
}
yangi()
const so = document.getElementById('soat')
so.oninput = () => { const v = +so.value, q = 26 - v, s2 = Math.floor(q), m = (q % 1) * 60; document.getElementById('soatq').value = `${String(Math.floor(v) % 24).padStart(2, '0')}:${v % 1 ? '30' : '00'}`; document.getElementById('qoldi').textContent = q ? `${s2 ? s2 + ' soat' : ''}${s2 && m ? ' ' : ''}${m ? m + ' daqiqa' : ''}` : '0 daqiqa' }

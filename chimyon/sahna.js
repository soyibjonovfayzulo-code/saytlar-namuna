import { xabar, aylan, qis, yumshoq } from '../umumiy/asos.js'

// Tepalikdan buloqqa: suv doira bo'lib ochiladi va butun ekranni egallaydi
const b = document.querySelector('.buloq'), t = document.querySelector('.t-matn'), m = document.querySelector('.b-matn'), tepa = document.querySelector('.tog-ich > video')
aylan(document.querySelector('.tog'), (p) => {
  const e = yumshoq((p - .12) / .55)
  b.style.clipPath = `circle(${e * 78}% at 50% ${100 - e * 45}%)`; b.style.visibility = e > 0 ? 'visible' : 'hidden'
  tepa.style.transform = `scale(${1 + p * .25})`
  t.style.opacity = 1 - qis((p - .1) / .25); t.style.visibility = p > .36 ? 'hidden' : 'visible'
  const k = qis((p - .62) / .16); m.style.opacity = k; m.style.transform = `translateY(${(1 - k) * 40}px)`
})

const f = document.getElementById('ariza'), kun = (d) => new Date(d + 5 * 3600e3).toISOString().slice(0, 10), chiroy = (s) => s.split('-').reverse().join('.')
f.kel.min = kun(Date.now()); f.kel.value = kun(Date.now() + 864e5)
function yangila() {
  const n = +f.kecha.value, kel = f.kel.value || f.kel.min, ket = new Date(Date.parse(kel) + n * 864e5).toISOString().slice(0, 10)
  const nima = [...f.querySelectorAll('[name=nima]:checked')].map((e) => e.value)
  document.getElementById('kechaq').value = n
  document.getElementById('ketish').textContent = `${chiroy(kel)} da kelasiz, ${chiroy(ket)} da qaytasiz.`
  xabar(document.getElementById('xabar'), `Assalomu alaykum! ${chiroy(kel)} dan ${n} kechaga, ${f.odam.value || 1} kishiga joy kerak.${nima.length ? ` Qiziqtirgani: ${nima.join(', ')}.` : ''} Bo‘sh joy bormi, narxi qancha?`)
}
f.oninput = yangila; yangila()

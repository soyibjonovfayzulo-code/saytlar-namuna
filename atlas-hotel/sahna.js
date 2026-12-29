import { til, xabar, aylan, qis, yumshoq } from '../umumiy/asos.js'

// Atlas parda ikki tomonga yig'iladi, ortidan xona ochiladi
const chap = document.querySelector('.chap'), ong = document.querySelector('.ong-mato'), nomi = document.querySelector('.nomi'), xm = document.querySelector('.xona-matn'), xona = document.querySelector('.parda-ich video')
aylan(document.querySelector('.parda'), (p) => {
  const e = yumshoq((p - .06) / .7), x = 1 - e * .84 // mato siqilgan sari buklari zichlashadi
  chap.style.transform = `scaleX(${x}) skewY(${e * 1.2}deg)`; ong.style.transform = `scaleX(${x}) skewY(${-e * 1.2}deg)`
  xona.style.transform = `scale(${1.18 - e * .18})`
  nomi.style.opacity = 1 - qis(p / .28); nomi.style.transform = `scale(${1 + p * .5})`
  const k = qis((e - .55) / .35); xm.style.opacity = k; xm.style.visibility = k > .02 ? 'visible' : 'hidden'
})
// Bron xabari
const f = document.getElementById('ariza'), son = (d) => { const z = new Date(d.getTime() + 5 * 3600e3); return z.toISOString().slice(0, 10) }
const bugun = new Date(), ert = (d, n) => son(new Date(new Date(d).getTime() + n * 864e5))
f.kel.min = son(bugun); f.kel.value = ert(bugun, 1); f.ket.value = ert(bugun, 3)
function yangila() {
  if (f.kel.value) { f.ket.min = ert(f.kel.value, 1); if (f.ket.value <= f.kel.value) f.ket.value = f.ket.min }
  const n = Math.round((new Date(f.ket.value) - new Date(f.kel.value)) / 864e5) || 0, en = til() === 'en', k = (v) => v.split('-').reverse().join('.')
  document.getElementById('tun').textContent = en ? `${n} night${n > 1 ? 's' : ''}` : `${n} kecha`
  xabar(document.getElementById('xabar'), en ? `Hello! I would like ${f.xona.value} room(s) for ${f.odam.value} guest(s), from ${k(f.kel.value)} to ${k(f.ket.value)}, ${n} night(s). Is it available, and what is the price?` : `Assalomu alaykum! ${k(f.kel.value)} dan ${k(f.ket.value)} gacha, ${n} kechaga ${f.xona.value} ta xona kerak, ${f.odam.value} kishimiz. Bo‘sh joy bormi va narxi qancha?`)
}
f.oninput = yangila; addEventListener('til', yangila); yangila()

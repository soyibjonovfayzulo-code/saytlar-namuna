import { xabar, aylan, qis, yumshoq } from '../umumiy/asos.js'

// Zal qorong'i boshlanadi, aylantirgan sari qandillar yonadi va zalga kirib boramiz
const sur = document.querySelector('.surat'), yon = document.getElementById('yoniq'), a = document.querySelector('.k-matn'), b = document.querySelector('.k-ikki')
aylan(document.querySelector('.kirish'), (p) => {
  sur.style.transform = `scale(${1 + p * .55})`; const n = yumshoq((p - .18) / .32); yon.style.opacity = n; sur.style.setProperty('--parda', .45 - n * .35)
  a.style.opacity = 1 - qis(p / .3); a.style.transform = `scale(${1 + p * 1.2})`
  const o = qis((p - .55) / .2); b.style.opacity = o; b.style.visibility = o > .05 ? 'visible' : 'hidden'
})

const maket = document.getElementById('maket')
const f = document.getElementById('ariza'), son = document.getElementById('son'); f.sana.min = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10)
function yangila() {
  const mehmon = +son.value; document.getElementById('sonq').value = mehmon; document.getElementById('stolq').textContent = Math.ceil(mehmon / 10)
  maket.style.transform = `scale(${2.1 - mehmon / 400 * 1.1})` // mehmon ko'paysa, zal kengroq ko'rinadi
  xabar(document.getElementById('xabar'), `Assalomu alaykum! ${f.tur.value} uchun zal kerak, ${mehmon} mehmon${f.sana.value ? `, sana ${f.sana.value.split('-').reverse().join('.')}` : ''}. Bo‘sh kun bormi va narxi qancha?`)
}
son.oninput = yangila; f.oninput = yangila; yangila()

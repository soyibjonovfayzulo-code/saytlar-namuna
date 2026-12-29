import { xabar, aylan, qis } from '../umumiy/asos.js'

// 24/7 yozuvi video ustida turadi, aylantirsa ichidan o'tib ketamiz
const r = document.querySelector('.raqam'), v = document.querySelector('.kir-ich video'), m = document.querySelector('.k-matn')
aylan(document.querySelector('.kir'), (p) => {
  r.style.transform = `translate(-50%,-50%) scale(${1 + p * p * 5})`; r.style.opacity = 1 - qis((p - .55) / .35)
  v.style.transform = `scale(${1.15 - p * .15})`; m.style.opacity = 1 - qis((p - .7) / .25)
})

// Bir takrorlik maksimum: Epley, w * (1 + r / 30); bitta takror bo'lsa vaznning o'zi
export const maks = (kg, t) => (t <= 1 ? kg : kg * (1 + t / 30))
const h = document.getElementById('hisob'), yax = (q) => (Math.round(q * 2) / 2).toString().replace('.', ',')
function hisobla() {
  const kg = Math.min(400, Math.max(0, +h.kg.value || 0)), t = Math.min(12, Math.max(1, Math.round(+h.tak.value || 1))), q = maks(kg, t)
  document.getElementById('rm').value = yax(q)
  document.getElementById('foiz').innerHTML = [[90, '3–4 takror'], [80, '7–8 takror'], [70, '11–12 takror'], [60, 'yengil, texnika uchun']].map(([f, n]) => `<tr style="--f:${f}%"><th scope="row">${f}%</th><td>${yax(q * f / 100)} kg</td><td>${n}</td></tr>`).join('')
}
h.oninput = hisobla; hisobla()

const so = document.getElementById('soat'), f = document.getElementById('ariza')
const GAP = [[12, 'Shahar uxlayapti, zal ishlayapti.'], [20, 'Ishdan oldin ulgurasiz.'], [34, 'Kunduzi kelsangiz ham bo‘ladi.'], [44, 'Ishdan keyin, odatdagi vaqt.'], [48, 'Kech bo‘ldi demang, eshik ochiq.']]
function yangila() {
  const q = +so.value, soat = `${String(q >> 1).padStart(2, '0')}:${q % 2 ? '30' : '00'}`
  document.getElementById('soatq').value = soat; document.getElementById('gap').textContent = GAP.find(([c]) => q < c)[1]
  xabar(document.getElementById('xabar'), `Salom! Maqsadim ${f.maq.value}. Soat ${soat} larda kelmoqchiman.${f.yangi.checked ? ' Birinchi marta kelyapman.' : ''} Abonement narxi qancha?`)
}
so.oninput = yangila; f.oninput = yangila; yangila()

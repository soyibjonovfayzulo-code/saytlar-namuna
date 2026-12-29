import { xabar } from '../umumiy/asos.js'

const kalit = document.getElementById('kalit'), garaj = document.querySelector('.garaj')
function oldir(h) { garaj.classList.toggle('yondi', h); kalit.setAttribute('aria-pressed', h); kalit.firstChild.textContent = h ? 'O‘chirish' : 'O‘t oldirish' }
let bosildi = false // o'zi yonishi: yoniq surat yuklangach, foydalanuvchi hali bosmagan bo'lsa
setTimeout(() => document.querySelector('.yoniq').decode().catch(() => {}).then(() => { if (!bosildi) oldir(true) }), 1800)
kalit.onclick = () => { bosildi = true; oldir(!garaj.classList.contains('yondi')) }

const Q = '#ff3b2f', S = '#ffb000', K = '#4aa3ff'
const CH = [
  ['Akkumulyator', Q, '<path d="M5 11h30v19H5zM10 11V7h6v4M24 11V7h6v4M10 19h6M24 19h6M27 16v6"/>', 'Zaryad bormayapti: generator, tasma yoki sim aybdor bo‘lishi mumkin.', 'Mashina akkumulyator tugaguncha yuradi. Keraksiz chiroqlarni o‘chirib, ustaga boring.'],
  ['Dvigatel', S, '<path d="M9 14h5l3-4h9l3 4h4v4h3v9h-3l-3 4H14l-3-4H7v-5H4M4 17v10M17 6h8"/>', 'Datchik, svecha yoki aralashma bo‘yicha xato yozilgan. Aniq kodni diagnostika ko‘rsatadi.', 'Chiroq miltillasa, tezlikni pasaytiring va yo‘l chetida to‘xtang.'],
  ['Moy bosimi', Q, '<path d="M4 17l6-3 5 3h12l9-5-8 13H13l-3-6M36 24c2 3 2 5 0 5s-2-2 0-5M16 17v-4M12 12h8"/>', 'Moy kam yoki bosimi tushgan. Bu eng xavfli belgi.', 'Darhol to‘xtab, dvigatelni o‘chiring. Yurishda davom etmang.'],
  ['Harorat', Q, '<path d="M19 6v15a5 5 0 1 0 4 0V6zM23 9h5M23 14h5M4 30c3-2 5 2 8 0s5 2 8 0 5 2 8 0 5 2 8 0"/>', 'Dvigatel qizib ketgan: sovitish suyuqligi, ventilyator yoki termostat.', 'To‘xtang va sovishini kuting. Issiq radiator qopqog‘ini ochmang.'],
  ['ABS', S, '<circle cx="20" cy="18" r="12"/><path d="M5 9a18 18 0 0 0 0 18M35 9a18 18 0 0 1 0 18"/><text x="20" y="22" font-size="10" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">ABS</text>', 'Tormozda g‘ildirak qulflanishidan himoya ishlamayapti, ko‘pincha g‘ildirak datchigi.', 'Oddiy tormoz ishlaydi, lekin masofani uzoqroq saqlang.'],
  ['Uzoq chiroq', K, '<path d="M22 6c9 0 14 5 14 12s-5 12-14 12c-3-6-3-18 0-24zM4 9h13M3 15h13M3 21h13M4 27h13"/>', 'Bu nosozlik emas: uzoq chiroq yoqilgan.', 'Qarshidan mashina kelsa, yaqin chiroqqa o‘ting.'],
]
const qut = document.getElementById('chiroqlar'), jav = document.getElementById('javob')
CH.forEach(([n, c, i, a, q], k) => {
  const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', c); b.innerHTML = `<svg viewBox="0 0 40 36" aria-hidden="true">${i}</svg>${n}`
  b.onclick = () => { [...qut.children].forEach((e) => e.setAttribute('aria-pressed', e === b)); jav.style.setProperty('--c', c); jav.innerHTML = `<h3>${n}</h3><p>${a}</p><p>${q}</p>` }
  qut.append(b); if (!k) b.click()
})
const f = document.getElementById('ariza')
const yangila = () => { const d = new FormData(f); xabar(document.getElementById('xabar'), `Assalomu alaykum, usta. Mashinam: ${d.get('mashina') || '(modelini yozing)'}. ${d.get('belgi')}. ${d.get('yur')}. Qachon kelsam bo‘ladi?`) }
f.oninput = yangila; yangila()

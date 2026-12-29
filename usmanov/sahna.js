import { til, aylan, qis, yumshoq } from '../umumiy/asos.js'

// Loydan lagangacha: har bosqichning o'z surati yoki videosi bor
const qadam = [...document.querySelectorAll('.qadam')], man = [...document.querySelector('.manzara').children], disk = document.querySelector('.disk')
const CHEGARA = [.14, .34, .54, .8, 2], OYNA = [0, 1, 2, 3, 3]
aylan(document.querySelector('.hikoya'), (p) => {
  const i = CHEGARA.findIndex((c) => p < c)
  qadam.forEach((e, k) => e.classList.toggle('faol', k === i))
  man.forEach((e, k) => e.classList.toggle('faol', k === OYNA[i]))
  const n = yumshoq((p - .57) / .2), olov = yumshoq((p - .8) / .07) * (1 - yumshoq((p - .92) / .08))
  disk.style.setProperty('--n', n * 40.3 + '%'); disk.style.setProperty('--olov', olov); disk.style.setProperty('--ch', qis((p - .88) / .12))
  disk.style.transform = `rotate(${(p - .54) * 150}deg) scale(${.94 + qis((p - .54) / .46) * .1})`
})

// Artib naqsh ochish: har surtish markaz atrofida sakkiz joyda takrorlanadi
const c = document.getElementById('boyoq'), x = c.getContext('2d', { willReadFrequently: true }), O = c.width / 2, YIG = 8, matn = document.getElementById('ochildi')
const loy = new Image(); let old = null, tayyor = false
const yoz = () => { matn.textContent = tayyor ? (til() === 'en' ? 'Done. In Rishtan you can see how it is really made.' : 'Tayyor. Buning haqiqiysi qanday chizilishini Rishtonda ko‘rasiz.') : '' }
function yangi() { tayyor = false; c.classList.remove('ochiq'); x.globalCompositeOperation = 'source-over'; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.drawImage(loy, 0, 0, c.width, c.height); x.globalCompositeOperation = 'destination-out'; yoz() }
function och() { tayyor = true; c.classList.add('ochiq'); yoz() }
function art(a, b) {
  x.lineCap = 'round'; x.lineWidth = 62; x.shadowBlur = 18; x.shadowColor = '#000'
  for (let i = 0; i < YIG; i++) { x.setTransform(1, 0, 0, 1, O, O); x.rotate(i / YIG * Math.PI * 2); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0] + .01, b[1]); x.stroke() }
}
function tekshir() { // naqshning uchdan ikki qismi ochilsa, qolgani o'zi ochiladi
  const d = x.getImageData(0, 0, c.width, c.height).data; let ochiq = 0, jami = 0
  for (let i = 0; i < c.width; i += 20) for (let j = 0; j < c.height; j += 20) if (Math.hypot(i - O, j - O) < O * .8) { jami++; if (d[(j * c.width + i) * 4 + 3] < 90) ochiq++ }
  if (ochiq / jami > .66) och()
}
const nuqta = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * c.width - O, (e.clientY - r.top) / r.height * c.height - O] }
c.addEventListener('pointerdown', (e) => { if (tayyor) return; c.setPointerCapture(e.pointerId); old = nuqta(e); art(old, old) })
c.addEventListener('pointermove', (e) => { if (!old) return; const n = nuqta(e); art(old, n); old = n })
for (const t of ['pointerup', 'pointercancel']) c.addEventListener(t, () => { if (old) tekshir(); old = null })
document.getElementById('tozala').onclick = yangi; document.getElementById('ochish').onclick = och; addEventListener('til', yoz)
loy.onload = () => { yangi(); art([0, -120], [70, -250]) }; loy.src = 'rasm/lagan-loy.webp'

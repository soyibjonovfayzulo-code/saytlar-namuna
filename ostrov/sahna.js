import { xabar, aylan, qis } from '../umumiy/asos.js'

// Kema: aylantirgan sari yaqinlashamiz, sarlavha osmonda qoladi
const kema = document.querySelector('.kema img'), dm = document.querySelector('.d-matn')
aylan(document.querySelector('.dengiz'), (p) => { kema.style.transform = `scale(${1 + p * .75})`; dm.style.opacity = 1 - qis((p - .45) / .3); dm.style.visibility = p > .78 ? 'hidden' : 'visible' })
// Sandiq ko'ringanda ochiladi
new IntersectionObserver(([e]) => e.target.classList.toggle('ochiq', e.isIntersecting), { threshold: .55 }).observe(document.getElementById('sandiq'))

// Xarita. Taomlar ro'yxati: Advantour'dagi tavsifdan, narxsiz
const TA = [['Osh', 24, 47, 'O‘zbekcha palov: guruch, sabzi va go‘sht. Tushlikka erta keling.'], ['Sho‘rva', 32, 25, 'Qaynoq, suyakli sho‘rva. Qishda birinchi buyuriladi.'], ['Basma', 48, 36, 'Go‘sht va sabzavot o‘z suvida, past olovda dimlanadi.'], ['Gulmohi', 70, 28, 'Butun baliq, limon bilan.'], ['Steyk', 81, 45, 'Qanday pishirishni ofitsiantga ayting: qonliroq yoki to‘liq.'], ['Pitsa va sushi', 67, 67, 'Bolalar va do‘stlar bilan kelganlar uchun.'], ['O‘z noni', 44, 73, 'Restoranning o‘z nonvoyxonasi bor. Issig‘ini so‘rang.']]
const bel = document.getElementById('belgilar'), ta = document.getElementById('taom'); let tanlangan = []
TA.forEach(([n, x, z, m], i) => { const b = document.createElement('button'); b.type = 'button'; const y = document.createElement('span'); y.textContent = n; b.append(y); b.style.left = x + '%'; b.style.top = z + '%'; b.onclick = () => och2(i); bel.append(b) })
function och2(i) {
  const [n, , , m] = TA[i], bor = tanlangan.includes(n)
  ;[...bel.children].forEach((b, j) => { b.setAttribute('aria-pressed', i === j); b.classList.toggle('olindi', tanlangan.includes(TA[j][0])) })
  ta.innerHTML = `<h3>${n}</h3><p>${m}</p><button type="button" class="tugma ${bor ? 'ikkinchi' : 'asosiy'}">${bor ? 'Ro‘yxatdan olish' : 'Ro‘yxatga qo‘shish'}</button>`
  ta.querySelector('button').onclick = () => { tanlangan = bor ? tanlangan.filter((t) => t !== n) : [...tanlangan, n]; och2(i); ta.querySelector('button').focus({ preventScroll: true }); yangila() }
}
const f = document.getElementById('ariza'); f.kun.value = f.kun.min = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10)
function yangila() { xabar(document.getElementById('xabar'), `Assalomu alaykum! ${f.kun.value.split('-').reverse().join('.')} kuni soat ${f.soat.value} ga ${f.odam.value || 1} kishilik stol kerak.${tanlangan.length ? ` Taomlar: ${tanlangan.join(', ')}.` : ''} Joy bormi?`) }
f.oninput = yangila; och2(0); yangila()

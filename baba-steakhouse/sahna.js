import { xabar, aylan, qis } from '../umumiy/asos.js'

// Olov: aylantirgan sari yaqinlashadi, matn tutundek ko'tarilib ketadi
const vid = document.querySelector('.ol-ich video'), mt = document.querySelector('.o-matn')
aylan(document.querySelector('.olov'), (p) => {
  vid.style.transform = `scale(${1 + p * .35})`
  mt.style.opacity = 1 - qis((p - .35) / .35); mt.style.transform = `translateY(${-p * 90}px)`
})
// Kesim: uchta surat, harorat ular orasida silliq o'tkazadi
const orta = document.getElementById('orta'), xom = document.getElementById('xom')

const D = [[52, 'Rare', 'Usti qovurilgan, ichi to‘q qizil va iliq. Juda yumshoq, suvi ko‘p.'], [57, 'Medium rare', 'O‘rtasi issiq va qizil. Marmar yog‘i erib, go‘shtga shimiladi.'], [63, 'Medium', 'Markazi pushti, cheti pishgan. Birinchi marta yeyayotganlar uchun qulay.'], [68, 'Medium well', 'Pushti rang deyarli qolmagan, go‘sht zichroq.'], [99, 'Well done', 'To‘liq pishgan. Suvi kamayadi, shuning uchun sous bilan yaxshi.']]
const is = document.getElementById('issiq'), f = document.getElementById('ariza'); f.kun.value = f.kun.min = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10); let nom = 'Medium rare'
function daraja() { const nishon = +is.value; xom.style.opacity = qis((56 - nishon) / 8); orta.style.opacity = qis((73 - nishon) / 14); const d = D.find((q) => nishon < q[0]); document.getElementById('grad').value = nishon; document.getElementById('nom').textContent = nom = d[1]; document.getElementById('izoh').textContent = d[2]; yangila() }
function yangila() { xabar(document.getElementById('xabar'), `Assalomu alaykum! ${f.kun.value.split('-').reverse().join('.')} kuni soat ${f.soat.value} ga ${f.odam.value || 1} kishilik stol kerak${f.bola.checked ? ', bolalar stulchasi bilan' : ''}. Steykni ${nom.toLowerCase()} qilib pishiring. Joy bormi?`) }
is.oninput = daraja; f.oninput = yangila; daraja()

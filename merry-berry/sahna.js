import { xabar } from '../umumiy/asos.js'

const f = document.getElementById('ariza'), suratlar = document.querySelectorAll('#idish img')
const ME = { malina: 'malinali', qulupnay: 'qulupnayli', chernika: 'chernikali' }
function yangila() {
  suratlar.forEach((e) => e.classList.toggle('bor', e.dataset.asos === f.asos.value))
  xabar(document.getElementById('xabar'), `Salom! Menga ${ME[f.meva.value]} ${f.asos.value}, ${f.muz.checked ? 'muzli' : 'muzsiz'}${f.krem.checked ? ', ustiga krem bilan' : ''}. Shunaqasi bormi, narxi qancha?`)
}
f.oninput = yangila; yangila()

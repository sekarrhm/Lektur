import source from './source2.json'
import { check, match, single, type Unit } from './types'

export default {
  source, topic: 'Dampak Media Sosial dan Teknologi', level: 'Menengah',
  intro: 'Apa yang terjadi pada fokusmu saat berpindah dari satu video ke video lain? Amati ringkasan penelitian dan bedakan angka temuan dari ilustrasi konsep.',
  goals: ['Menafsirkan temuan penelitian dengan tepat.', 'Membedakan kaitan dan sebab-akibat.', 'Menjelaskan fungsi sanggahan dalam argumen.'],
  blocks: [
    { title: 'Mengenali istilah dan klaim', from: 0, to: 2, check: 'Apa yang dimaksud dengan popcorn brain pada bagian ini?', feedback: 'Istilah itu menggambarkan pikiran yang melompat dari satu hal ke hal lain. Pengalaman menggulir video berfungsi sebagai pemantik.' },
    { title: 'Membaca temuan dan langkah praktis', from: 2, to: 4, check: 'Apa kata yang menandai batas kesimpulan penelitian?', feedback: 'Kata “berkaitan” menunjukkan hubungan yang dilaporkan, bukan bukti bahwa penggunaan video pendek menyebabkan kesulitan fokus.' },
    { title: 'Menafsirkan sanggahan', from: 4, to: 5, check: 'Mengapa penulis tetap menyarankan menjaga fokus meskipun popcorn brain bukan diagnosis?', feedback: 'Penulis mengakui batas istilah dan bukti, tetapi menyebut kaitan muncul berulang kali dan langkah yang disarankan mudah dicoba.' },
  ],
  questions: [
    single('Identifikasi klaim', 'Klaim apa yang disampaikan penulis setelah menjelaskan istilah popcorn brain?', ['Semua penggunaan ponsel perlu dilarang.', 'Popcorn brain adalah diagnosis resmi.', 'Menonton video pendek secara berlebihan melemahkan kemampuan remaja untuk berfokus.', 'Remaja tidak dapat mengelola kebiasaan digitalnya.'], 2, 'Klaim tersebut dinyatakan langsung pada akhir paragraf kedua. Kekuatan klaim perlu dibaca bersama batas kesimpulan pada penutup.'),
    single('Interpretasi data', 'Apa arti angka 46.912 dalam infografik?', ['Jumlah peserta dalam tinjauan penelitian', 'Jumlah penelitian yang ditinjau', 'Jumlah video yang diamati', 'Usia rata-rata peserta'], 0, 'Infografik memberi label “peserta” pada 46.912. Jumlah penelitian dan usia rata-rata ditampilkan terpisah.'),
    single('Inferensi', 'Kesimpulan mana yang sesuai dengan batas temuan penelitian?', ['Video pendek menyebabkan gangguan fokus pada semua remaja.', 'Usia peserta membuktikan bahwa temuan hanya berlaku pada dewasa.', 'Kesulitan fokus selalu menyebabkan orang menonton video pendek.', 'Penggunaan intens dan kesulitan fokus berkaitan, tetapi arah sebab-akibat tidak ditetapkan di teks.'], 3, 'Paragraf temuan memakai “berkaitan”; paragraf akhir menegaskan sebagian besar penelitian belum menunjukkan sebab-akibat.'),
    single('Analisis sanggahan', 'Apa fungsi bagian tentang istilah populer dan diagnosis?', ['Membatalkan seluruh saran penulis.', 'Mengakui batas istilah dan bukti sambil menjelaskan mengapa langkah pencegahan tetap layak dicoba.', 'Menunjukkan bahwa penelitian sudah menghasilkan diagnosis baru.', 'Mengganti penjelasan penelitian dengan anekdot.'], 1, 'Penulis menerima bahwa istilahnya bukan diagnosis dan buktinya terbatas, lalu mempertahankan saran yang murah dan mudah dicoba.'),
    check('Analisis struktur', 'Mana yang merupakan langkah praktis yang disebut dalam teks? Pilih semua yang tepat.', ['Menggunakan focus mode.', 'Menunggu diagnosis sebelum mengatur kebiasaan digital.', 'Mencoba metode Pomodoro.', 'Membaca artikel panjang tanpa berpindah topik.'], [0, 2, 3], 'Ketiga langkah disebut di paragraf sebelum sanggahan; penulis justru menyatakan tidak perlu menunggu diagnosis.'),
    match('Hubungan klaim dan dukungan', 'Pasangkan unsur dengan fungsinya dalam teks.', ['Temuan dari 42 penelitian', 'Video berikutnya memberi imbalan instan', 'Popcorn brain bukan diagnosis resmi'], ['Penjelasan konseptual', 'Batas istilah', 'Bukti penelitian'], [2, 0, 1], 'Tinjauan memberikan bukti penelitian, imbalan instan membantu menjelaskan suatu mekanisme yang diusulkan, dan pernyataan diagnosis membatasi makna istilah.'),
  ],
  essay: 'Bagaimana kamu akan menjelaskan kepada teman bahwa temuan penelitian menunjukkan kaitan, bukan kepastian sebab-akibat? Gunakan satu rincian dari bacaan.',
} satisfies Unit

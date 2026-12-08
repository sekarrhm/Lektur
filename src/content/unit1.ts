import source from './source1.json'
import { check, match, single, type Unit } from './types'

export default {
  source, topic: 'Gaya Hidup dan Isu Remaja', level: 'Dasar',
  intro: 'Pernahkah kamu memberi hadiah untuk diri sendiri setelah menyelesaikan sesuatu? Amati bentuk hadiah pada grafik, lalu perkirakan pendapat yang akan disampaikan penulis.',
  goals: ['Menemukan gagasan utama dan klaim penulis.', 'Membedakan alasan dan bukti pendukung.', 'Menghubungkan data visual dengan klaim.'],
  blocks: [
    { title: 'Mengenali persoalan', from: 0, to: 1, check: 'Menurut penulis, mengapa self-reward perlu dikendalikan?', feedback: 'Pada akhir paragraf pembuka, penulis menyatakan bahwa self-reward perlu dikendalikan agar tidak berubah menjadi pola belanja boros.' },
    { title: 'Menelusuri alasan dan bukti', from: 1, to: 3, check: 'Alasan mana yang didukung langsung oleh data pilihan hadiah?', feedback: 'Angka pilihan makanan dan barang mendukung alasan pertama: hadiah umumnya berbentuk pembelian. Paragraf berikutnya membahas dorongan untuk puas saat itu juga.' },
    { title: 'Meninjau saran penulis', from: 3, to: 4, check: 'Sebutkan satu bentuk hadiah yang tidak membebani dompet menurut teks.', feedback: 'Penulis menyarankan beristirahat, menekuni hobi, atau menghabiskan waktu bersama orang terdekat.' },
  ],
  questions: [
    single('Identifikasi klaim', 'Apa klaim utama penulis?', ['Semua hadiah sebaiknya dibeli secara digital.', 'Self-reward perlu dikendalikan agar tidak menjadi pola belanja boros.', 'Self-reward harus dihindari sepenuhnya.', 'Pengetahuan menabung selalu mencegah belanja impulsif.'], 1, 'Kalimat terakhir paragraf pembuka menyatakan perlunya mengendalikan self-reward, bukan menghapus kebiasaan itu.'),
    single('Interpretasi visual', 'Kategori apa yang paling banyak dipilih menurut grafik?', ['Barang', 'Bentuk nonmaterial', 'Makanan atau pengalaman kuliner', 'Ketiga kategori sama besar'], 2, 'Batang makanan atau pengalaman kuliner paling panjang dan berlabel 42%.'),
    single('Identifikasi alasan', 'Mengapa pengetahuan keuangan saja belum tentu cukup?', ['Dorongan untuk segera merasa puas dapat mengalahkan niat menabung.', 'Orang yang menabung tidak membutuhkan istirahat.', 'Platform digital selalu menghentikan pembelian.', 'Semua orang memilih hadiah nonmaterial.'], 0, 'Pada alasan kedua, penulis menjelaskan bahwa keinginan segera merasa puas dapat mengalahkan pengetahuan tentang menabung, terutama saat lelah atau jenuh.'),
    single('Hubungan bukti dan alasan', 'Bagaimana data makanan dan barang mendukung alasan pertama?', ['Data menunjukkan tingkat keborosan semua responden.', 'Data membuktikan bahwa semua transaksi dilakukan lewat aplikasi.', 'Data membuktikan bahwa semua hadiah membutuhkan uang.', 'Kedua kategori itu menunjukkan bahwa banyak responden menghadiahi diri lewat pembelian.'], 3, 'Kategori makanan dan barang merupakan pembelian. Grafik tidak mengukur keborosan atau saluran transaksi.'),
    check('Interpretasi saran', 'Mana yang disebut penulis sebagai hadiah tanpa membebani dompet? Pilih semua yang tepat.', ['Beristirahat', 'Membeli barang melalui aplikasi', 'Menekuni hobi', 'Menghabiskan waktu bersama orang terdekat'], [0, 2, 3], 'Ketiga alternatif disebut langsung di paragraf penutup. Membeli barang melalui aplikasi justru muncul dalam pembahasan kemudahan transaksi.'),
    match('Struktur argumen', 'Pasangkan kutipan atau gagasan dengan fungsinya.', ['Self-reward perlu dikendalikan.', 'Keinginan dapat menjadi transaksi dalam beberapa sentuhan.', '42% responden memilih makanan.'], ['Bukti survei', 'Klaim utama', 'Penjelasan alasan'], [1, 2, 0], 'Pernyataan pertama adalah posisi penulis, kedua menerangkan kemudahan pembelian, dan ketiga memberi bukti berupa data.'),
  ],
  essay: 'Jelaskan bagaimana data pada grafik mendukung salah satu alasan penulis. Sebutkan satu hal yang tidak dapat disimpulkan hanya dari grafik.',
} satisfies Unit

export const SPMB_CONFIG = {
  schoolName: 'Darul Hijrah Kediri',
  unitTitle: 'MTs/MA Putra & MTs Putri',
  academicYear: '2027/2028',
  tagline: "Qur'an, Language And Talent Boarding School",
  mottoEn: "Qur'an Is Our Crown, Language Is Our Throne, Talent Is Our Strength",
  mottoId:
    "Al-Qur'an adalah Mahkota Kita, Bahasa adalah Takhta Kita, Bakat adalah Kekuatan Kita",
  websiteUrl: 'https://web-dh-kediri.vercel.app/',

  registrationFee: 200_000,
  registrationFeeFormatted: 'Rp 200.000',

  bankAccount: {
    bankName: 'Bank Jawa Timur (BJT)',
    accountNumber: '6112003337',
    accountHolder: 'Yayasan Ar-Risalah',
  },

  contacts: {
    putra: {
      label: 'Putra',
      display: '08216700693',
      waNumber: '628216700693',
    },
    putri: {
      label: 'Putri',
      display: '081217574774',
      waNumber: '6281217574774',
    },
  },

  offlineService: {
    office: 'Kantor Yayasan Ar-Risalah Hidayatullah Kediri',
    address:
      'Jl. K.H. Wahid Hasyim Gg. 5B No. 20, Bandar Lor, Kota Kediri, Prov. Jawa Timur',
    schedule: [
      { day: "Senin - Jum'at", time: '08.00 – 14.00 WIB' },
      { day: 'Sabtu', time: '08.00 – 11.00 WIB' },
    ],
  },

  waves: [
    { name: 'Gelombang I', period: 'Agustus – Desember 2026' },
    { name: 'Gelombang II', period: 'Januari – Maret 2027' },
    { name: 'Gelombang III', period: 'April – Juni 2027' },
  ],

  quota: {
    putra: 30,
    putri: 20,
    note: 'Pendaftaran ditutup sewaktu-waktu bila kuota kelas telah terpenuhi.',
  },

  requirements: [
    'Mengisi formulir pendaftaran',
    'Membayar biaya pendaftaran sebesar Rp 200.000',
    'Memiliki NISN (Nomor Induk Siswa Nasional)',
    'Menyerahkan scan / fotokopi Kartu Keluarga (KK)',
    'Menyerahkan scan / fotokopi Akta Kelahiran',
    'Menyerahkan scan / fotokopi KTP Orang Tua',
    'Menyerahkan scan / fotokopi Kartu Prasejahtera / Surat Keterangan Tidak Mampu dari kelurahan (bagi program Beasiswa Tidak Mampu)',
  ],

  testInfo:
    'Tahap Tes & Observasi Orang Tua akan dijadwalkan setelah melakukan proses pendaftaran.',

  discounts: [
    'Alumni SD/MI, SMP/MTs Hidayatullah, sekolah mitra (kerjasama), dan saudara kandung mendapatkan diskon Jariyah Gedung sebesar 50% (ditambah 5% jika memiliki saudara kandung yang bersekolah di Darul Hijrah Kediri).',
    '10 pendaftar pertama SMP/SMA Gratis Uang Gedung.',
  ],
} as const

export interface FeeRow {
  no: number
  label: string
  tidakMampu: string
  prestasi: string
  mandiri: string
}

export const FEE_ROWS: FeeRow[] = [
  {
    no: 1,
    label: 'Pendaftaran',
    tidakMampu: '200.000',
    prestasi: '200.000',
    mandiri: '200.000',
  },
  {
    no: 2,
    label: 'Uang Gedung',
    tidakMampu: '1.000.000',
    prestasi: '1.500.000',
    mandiri: '3.000.000',
  },
  {
    no: 3,
    label: 'Taklifah Syahriah (Per Bulan)*1',
    tidakMampu: '150.000',
    prestasi: '300.000',
    mandiri: '600.000',
  },
  {
    no: 4,
    label: 'Uang Kegiatan (Per Tahun)*2',
    tidakMampu: '500.000',
    prestasi: '500.000',
    mandiri: '1.000.000',
  },
  {
    no: 5,
    label: 'Buku Tahun Pertama*3',
    tidakMampu: '-',
    prestasi: '500.000',
    mandiri: '500.000',
  },
  {
    no: 6,
    label: 'Seragam Tahun Pertama*4',
    tidakMampu: '900.000',
    prestasi: '900.000',
    mandiri: '900.000',
  },
  {
    no: 7,
    label: 'Perlengkapan Asrama*5',
    tidakMampu: '-',
    prestasi: '-',
    mandiri: '600.000',
  },
]

export const FEE_TOTALS = {
  tidakMampu: '2.750.000',
  prestasi: '3.900.000',
  mandiri: '6.800.000',
} as const

export const FEE_NOTES = [
  '*1: Sudah termasuk sekolah, asrama, makan, listrik, dan air.',
  '*2: Sudah termasuk kegiatan tadabur / rihlah.',
  '*3: Sudah termasuk buku formal, Diniyah, dan Panduan Santri.',
  '*4: 6 stel seragam (seragam sekolah 2 stel, Seragam Kepanduan, Seragam Beladiri, Seragam Bola, dan Seragam Sholat).',
  '*5: Sudah termasuk ranjang, lemari, dan kasur.',
] as const

export const JENJANG_OPTIONS = [
  { value: 'putra', label: 'MTs Putra' },
  { value: 'ma_putra', label: 'MA Putra' },
  { value: 'putri', label: 'MTs Putri' },
] as const

export const KOMITMEN_OPTIONS = [
  {
    value: 'mandiri',
    label: 'Mandiri',
    summary: 'Total awal Rp 6.800.000 · Syahriah Rp 600.000/bulan',
    columnKey: 'mandiri' as const,
  },
  {
    value: 'beasiswa-berprestasi',
    label: 'Beasiswa Prestasi',
    summary: 'Total awal Rp 3.900.000 · Syahriah Rp 300.000/bulan',
    columnKey: 'prestasi' as const,
  },
  {
    value: 'beasiswa-tidak-mampu',
    label: 'Beasiswa Tidak Mampu',
    summary: 'Total awal Rp 2.750.000 · Syahriah Rp 150.000/bulan',
    columnKey: 'tidakMampu' as const,
  },
] as const

export function getJenjangLabel(value: string): string {
  return JENJANG_OPTIONS.find((item) => item.value === value)?.label ?? value
}

export function getKomitmenLabel(value: string): string {
  return KOMITMEN_OPTIONS.find((item) => item.value === value)?.label ?? value
}

export function buildWhatsAppConfirmUrl(
  jenjang: string,
  namaLengkap?: string
): string {
  const isPutri = jenjang === 'putri'
  const contact = isPutri ? SPMB_CONFIG.contacts.putri : SPMB_CONFIG.contacts.putra
  const text = namaLengkap
    ? `Assalamu'alaikum, saya ingin mengonfirmasi pembayaran pendaftaran SPMB ${SPMB_CONFIG.academicYear} atas nama ${namaLengkap} (${getJenjangLabel(jenjang)}).`
    : `Assalamu'alaikum, saya ingin mengonfirmasi pembayaran pendaftaran SPMB ${SPMB_CONFIG.academicYear}.`

  return `https://wa.me/${contact.waNumber}?text=${encodeURIComponent(text)}`
}

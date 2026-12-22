'use client'

import { useState } from 'react'
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react'
import {
  FEE_NOTES,
  FEE_ROWS,
  FEE_TOTALS,
  SPMB_CONFIG,
} from '@/lib/spmb-config'

type InfoTab = 'syarat' | 'biaya' | 'kontak'

export function FeeSummaryTable({
  highlightedProgram,
}: {
  highlightedProgram?: 'tidakMampu' | 'prestasi' | 'mandiri' | null
}) {
  const colClass = (key: 'tidakMampu' | 'prestasi' | 'mandiri') =>
    highlightedProgram === key
      ? 'bg-emerald-100/80 text-emerald-950 font-semibold'
      : ''

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-lg border border-emerald-200 bg-white">
        <table className="w-full min-w-[540px] text-sm">
          <thead>
            <tr className="bg-emerald-700 text-white">
              <th className="py-2.5 px-3 text-left font-semibold w-10">No</th>
              <th className="py-2.5 px-3 text-left font-semibold">Rincian Biaya</th>
              <th
                className={`py-2.5 px-3 text-right font-semibold ${
                  highlightedProgram === 'tidakMampu' ? 'bg-emerald-900' : ''
                }`}
              >
                Beasiswa Tidak Mampu
              </th>
              <th
                className={`py-2.5 px-3 text-right font-semibold ${
                  highlightedProgram === 'prestasi' ? 'bg-emerald-900' : ''
                }`}
              >
                Beasiswa Prestasi
              </th>
              <th
                className={`py-2.5 px-3 text-right font-semibold ${
                  highlightedProgram === 'mandiri' ? 'bg-emerald-900' : ''
                }`}
              >
                Mandiri
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-100">
            {FEE_ROWS.map((row) => (
              <tr key={row.no} className="hover:bg-emerald-50/40">
                <td className="py-2 px-3 text-gray-500">{row.no}</td>
                <td className="py-2 px-3 text-gray-800">{row.label}</td>
                <td className={`py-2 px-3 text-right tabular-nums ${colClass('tidakMampu')}`}>
                  {row.tidakMampu === '-' ? '-' : `Rp ${row.tidakMampu}`}
                </td>
                <td className={`py-2 px-3 text-right tabular-nums ${colClass('prestasi')}`}>
                  {row.prestasi === '-' ? '-' : `Rp ${row.prestasi}`}
                </td>
                <td className={`py-2 px-3 text-right tabular-nums ${colClass('mandiri')}`}>
                  {row.mandiri === '-' ? '-' : `Rp ${row.mandiri}`}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-emerald-50 font-bold text-emerald-950 border-t-2 border-emerald-300">
              <td colSpan={2} className="py-2.5 px-3 text-right">
                Jumlah Total
              </td>
              <td className={`py-2.5 px-3 text-right tabular-nums ${colClass('tidakMampu')}`}>
                Rp {FEE_TOTALS.tidakMampu}
              </td>
              <td className={`py-2.5 px-3 text-right tabular-nums ${colClass('prestasi')}`}>
                Rp {FEE_TOTALS.prestasi}
              </td>
              <td className={`py-2.5 px-3 text-right tabular-nums ${colClass('mandiri')}`}>
                Rp {FEE_TOTALS.mandiri}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <p className="text-xs text-gray-600">
        * Nominal biaya sama untuk program <strong>Putri</strong> maupun <strong>Putra</strong>.
      </p>

      <ul className="space-y-1 text-xs text-gray-700 bg-white/80 border border-emerald-100 rounded-md p-3">
        {FEE_NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>

      <div className="space-y-1.5 text-xs text-emerald-900 bg-amber-50 border border-amber-200 rounded-md p-3">
        <p className="font-semibold text-amber-900 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          Program Diskon & Promo
        </p>
        <ol className="list-decimal list-inside space-y-1 text-amber-900/90">
          {SPMB_CONFIG.discounts.map((discount) => (
            <li key={discount}>{discount}</li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export default function SpmbInfoSection() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<InfoTab>('syarat')

  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 overflow-hidden">
      {/* Quick Highlights Strip */}
      <div className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 text-emerald-900">
            <Info className="w-5 h-5 shrink-0 text-emerald-700" />
            <div>
              <h2 className="font-bold text-base leading-tight">
                Informasi SPMB Tahun Ajaran {SPMB_CONFIG.academicYear}
              </h2>
              <p className="text-xs text-emerald-700">
                {SPMB_CONFIG.unitTitle} {SPMB_CONFIG.schoolName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-800 bg-white border border-emerald-300 hover:bg-emerald-100 rounded-lg px-3 py-2 transition shrink-0"
          >
            {isOpen ? 'Tutup Detail' : 'Lihat Syarat & Rincian Biaya'}
            {isOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-white border border-emerald-100 rounded-lg p-3 flex items-start gap-2.5">
            <Wallet className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-gray-500">Biaya Pendaftaran</p>
              <p className="font-bold text-gray-900 text-sm">
                {SPMB_CONFIG.registrationFeeFormatted}
              </p>
            </div>
          </div>

          <div className="bg-white border border-emerald-100 rounded-lg p-3 flex items-start gap-2.5">
            <Users className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-gray-500">Kuota TA {SPMB_CONFIG.academicYear}</p>
              <p className="font-bold text-gray-900 text-sm">
                {SPMB_CONFIG.quota.putra} Putra · {SPMB_CONFIG.quota.putri} Putri
              </p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-amber-800">Promo Pendaftar Awal</p>
              <p className="font-bold text-amber-950">
                10 Pendaftar Pertama Gratis Uang Gedung
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Full Information */}
      {isOpen && (
        <div className="border-t border-emerald-200 bg-white/60">
          <div className="flex border-b border-emerald-200 bg-emerald-50 px-4 gap-1 overflow-x-auto">
            {(
              [
                { id: 'syarat', label: 'Syarat & Jadwal' },
                { id: 'biaya', label: 'Rincian Biaya' },
                { id: 'kontak', label: 'Tempat & Kontak' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-emerald-700 text-emerald-900'
                    : 'border-transparent text-gray-600 hover:text-emerald-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-5 text-sm">
            {activeTab === 'syarat' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-emerald-900 mb-2.5">
                    I. Syarat-syarat Pendaftaran
                  </h3>
                  <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-gray-700">
                    {SPMB_CONFIG.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-emerald-900 mb-2 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      II. Waktu Pendaftaran
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-gray-700">
                      {SPMB_CONFIG.waves.map((wave) => (
                        <li
                          key={wave.name}
                          className="flex justify-between gap-2 bg-white border border-emerald-100 rounded px-3 py-1.5"
                        >
                          <span className="font-medium text-gray-800">{wave.name}</span>
                          <span className="text-gray-600">{wave.period}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-900 space-y-1">
                    <p className="font-semibold">III. Tahap Tes & Observasi Orang Tua</p>
                    <p>{SPMB_CONFIG.testInfo}</p>
                    <p className="pt-1 font-medium text-blue-800">
                      IV. {SPMB_CONFIG.quota.note}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'biaya' && <FeeSummaryTable />}

            {activeTab === 'kontak' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="bg-white border border-emerald-100 rounded-lg p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-emerald-900 mb-1 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 shrink-0" />
                      Tempat Pendaftaran Offline
                    </h3>
                    <p className="font-medium text-gray-800">
                      {SPMB_CONFIG.offlineService.office}
                    </p>
                    <p className="text-gray-600 mt-0.5">
                      {SPMB_CONFIG.offlineService.address}
                    </p>
                  </div>

                  <div className="border-t pt-3">
                    <h4 className="font-semibold text-emerald-900 mb-1 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 shrink-0" />
                      Jam Pelayanan Offline
                    </h4>
                    <ul className="space-y-1 text-gray-700">
                      {SPMB_CONFIG.offlineService.schedule.map((item) => (
                        <li key={item.day} className="flex justify-between gap-2">
                          <span>{item.day}</span>
                          <span className="font-medium">{item.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-white border border-emerald-100 rounded-lg p-4 space-y-3">
                  <h3 className="font-semibold text-emerald-900 mb-1 flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    Konfirmasi Transfer via WhatsApp
                  </h3>
                  <div className="space-y-2">
                    <a
                      href={`https://wa.me/${SPMB_CONFIG.contacts.putra.waNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-md border border-emerald-200 hover:bg-emerald-50 transition"
                    >
                      <span className="font-medium text-gray-800">
                        Admin Putra
                      </span>
                      <span className="font-mono font-semibold text-emerald-700">
                        {SPMB_CONFIG.contacts.putra.display}
                      </span>
                    </a>
                    <a
                      href={`https://wa.me/${SPMB_CONFIG.contacts.putri.waNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-md border border-emerald-200 hover:bg-emerald-50 transition"
                    >
                      <span className="font-medium text-gray-800">
                        Admin Putri
                      </span>
                      <span className="font-mono font-semibold text-emerald-700">
                        {SPMB_CONFIG.contacts.putri.display}
                      </span>
                    </a>
                  </div>

                  <p className="text-xs text-gray-600 pt-1">
                    Pendaftaran online:{' '}
                    <a
                      href={SPMB_CONFIG.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 underline hover:text-emerald-900"
                    >
                      {SPMB_CONFIG.websiteUrl}
                    </a>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, ExternalLink, MessageCircle, RotateCcw } from 'lucide-react'
import {
  SPMB_CONFIG,
  buildWhatsAppConfirmUrl,
  getJenjangLabel,
  getKomitmenLabel,
} from '@/lib/spmb-config'

interface SuccessMessageProps {
  formData: any
  onReset?: () => void
}

export default function SuccessMessage({ formData, onReset }: SuccessMessageProps) {
  const isPutri = formData.jenjang === 'putri'
  const waContact = isPutri ? SPMB_CONFIG.contacts.putri : SPMB_CONFIG.contacts.putra
  const waUrl = buildWhatsAppConfirmUrl(formData.jenjang, formData.nama_lengkap)

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 py-8 px-4 sm:py-12 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-auto">
        <Card className="shadow-xl border-0">
          <CardContent className="p-6 sm:p-8 text-center">
            <div className="flex justify-center mb-5">
              <CheckCircle className="w-20 h-20 text-emerald-600" />
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-emerald-800 mb-3">
              Pendaftaran Berhasil!
            </h1>

            <p className="text-gray-700 text-base sm:text-lg mb-6">
              Terima kasih telah mendaftar SPMB {SPMB_CONFIG.academicYear}{' '}
              <strong>{SPMB_CONFIG.schoolName}</strong>. Data Anda telah kami terima.
            </p>

            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5 mb-6 text-left">
              <h2 className="text-lg font-semibold text-emerald-900 mb-3">
                Ringkasan Data Pendaftar
              </h2>

              <div className="space-y-2.5 text-sm text-gray-700">
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Nama Lengkap:</span>
                  <span className="text-right">{formData.nama_lengkap}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Jenis Kelamin:</span>
                  <span>{formData.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Jenjang:</span>
                  <span>{getJenjangLabel(formData.jenjang)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Asal Sekolah:</span>
                  <span className="text-right">{formData.asal_sekolah}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Nama Ayah:</span>
                  <span className="text-right">{formData.nama_ayah}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Nama Ibu:</span>
                  <span className="text-right">{formData.nama_ibu}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">Program Pembiayaan:</span>
                  <span className="text-right">{getKomitmenLabel(formData.komitmen_spp)}</span>
                </div>
                {formData.bukti_pembayaran && (
                  <div className="flex justify-between items-center gap-4 pt-1 border-t border-emerald-200">
                    <span className="font-semibold">Bukti Pembayaran:</span>
                    <a
                      href={formData.bukti_pembayaran}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-700 font-medium underline hover:text-emerald-900"
                    >
                      Lihat Bukti
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-left text-sm text-amber-900 space-y-2">
              <p className="font-semibold">Langkah Selanjutnya:</p>
              <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm">
                <li>
                  Konfirmasi pembayaran ({SPMB_CONFIG.registrationFeeFormatted}) melalui WhatsApp
                  Panitia {waContact.label} ({waContact.display}).
                </li>
                <li>{SPMB_CONFIG.testInfo}</li>
                <li>
                  Siapkan berkas asli/fotokopi (KK, Akta Kelahiran, KTP Orang Tua, NISN, dan
                  Kartu Prasejahtera/SKTM khusus Beasiswa Tidak Mampu).
                </li>
              </ol>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Konfirmasi via WhatsApp ({waContact.label})
                </a>
              </Button>

              {onReset && (
                <Button type="button" variant="outline" onClick={onReset}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Kembali ke Form
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

'use client'

import { useRef, useState } from 'react'
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Loader2,
  MessageCircle,
  Trash2,
  Upload,
} from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { SPMB_CONFIG, buildWhatsAppConfirmUrl } from '@/lib/spmb-config'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'application/pdf']
const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB

interface PaymentProofSectionProps {
  paymentProofUrl: string | null
  namaLengkap?: string
  jenjang?: string
  error?: string
  isUploading?: boolean
  onFileUpload: (file: File) => void
  onRemove: () => void
}

export default function PaymentProofSection({
  paymentProofUrl,
  namaLengkap,
  jenjang,
  error,
  isUploading = false,
  onFileUpload,
  onRemove,
}: PaymentProofSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [localError, setLocalError] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [fileName, setFileName] = useState<string>('')
  const [isPdf, setIsPdf] = useState(false)

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(SPMB_CONFIG.bankAccount.accountNumber)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setLocalError('Gagal menyalin nomor rekening. Silakan salin secara manual.')
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setLocalError('Format file tidak didukung. Gunakan JPG, PNG, atau PDF.')
      event.target.value = ''
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setLocalError('Ukuran file melebihi batas maksimal 5MB.')
      event.target.value = ''
      return
    }

    setLocalError('')
    setFileName(file.name)
    setIsPdf(file.type === 'application/pdf')
    onFileUpload(file)
    event.target.value = ''
  }

  const handleRemove = () => {
    setLocalError('')
    setFileName('')
    setIsPdf(false)
    if (inputRef.current) {
      inputRef.current.value = ''
    }
    onRemove()
  }

  const displayError = localError || error
  const uploadedIsPdf =
    isPdf || (paymentProofUrl ? /\.pdf(\?|$)/i.test(paymentProofUrl) : false)

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Pembayaran & Bukti Transfer
      </h2>

      {/* Informasi Pembayaran */}
      <div className="mb-6 p-4 sm:p-5 bg-emerald-50 border border-emerald-200 rounded-lg space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-emerald-900 mb-1">
            Informasi Pembayaran Pendaftaran
          </h3>
          <p className="text-sm text-emerald-800">
            Biaya pendaftaran sebesar{' '}
            <strong>{SPMB_CONFIG.registrationFeeFormatted}</strong> dapat ditransfer ke rekening
            berikut (atau ke nomor rekening virtual account yang diberikan panitia):
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-emerald-200 rounded-md p-3">
          <div className="text-sm text-gray-800">
            <p className="font-semibold text-emerald-900">
              {SPMB_CONFIG.bankAccount.bankName}
            </p>
            <p className="font-mono text-lg font-bold tracking-wide text-gray-900">
              {SPMB_CONFIG.bankAccount.accountNumber}
            </p>
            <p className="text-xs text-gray-600">
              a.n. {SPMB_CONFIG.bankAccount.accountHolder}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopyAccount}
            className="border-emerald-300 text-emerald-800 hover:bg-emerald-100 shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-1.5" />
                Tersalin
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-1.5" />
                Salin Rekening
              </>
            )}
          </Button>
        </div>

        <div className="text-xs text-emerald-800 space-y-1.5 pt-1">
          <p>
            Setelah transfer, unggah bukti pembayaran di bawah ini dan lakukan konfirmasi melalui
            WhatsApp:
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={buildWhatsAppConfirmUrl('putra', namaLengkap)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 font-medium px-2.5 py-1.5 rounded-md border transition ${
                jenjang && jenjang !== 'putri'
                  ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-white border-emerald-300 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Putra: {SPMB_CONFIG.contacts.putra.display}
            </a>
            <a
              href={buildWhatsAppConfirmUrl('putri', namaLengkap)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 font-medium px-2.5 py-1.5 rounded-md border transition ${
                jenjang === 'putri'
                  ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-white border-emerald-300 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Putri: {SPMB_CONFIG.contacts.putri.display}
            </a>
          </div>
          <p className="text-emerald-700 pt-1">{SPMB_CONFIG.testInfo}</p>
        </div>
      </div>

      {/* Upload Bukti Pembayaran */}
      <div>
        <Label
          htmlFor="bukti_pembayaran"
          className="text-sm font-semibold text-gray-700 mb-2 block"
        >
          Upload Bukti Pembayaran <span className="text-red-600">*</span>
        </Label>
        <p className="text-xs text-gray-500 mb-3">
          Format: JPG, PNG, PDF (Maks 5MB)
        </p>

        <div
          className={`border-2 border-dashed rounded-lg p-6 transition ${
            displayError
              ? 'border-red-400 bg-red-50/40'
              : paymentProofUrl
                ? 'border-emerald-400 bg-emerald-50/30'
                : 'border-gray-300 hover:border-emerald-500'
          }`}
        >
          <input
            ref={inputRef}
            id="bukti_pembayaran"
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={handleFileChange}
            disabled={isUploading}
            className="hidden"
          />

          {isUploading ? (
            <div className="flex flex-col items-center justify-center py-4 text-emerald-700">
              <Loader2 className="w-8 h-8 animate-spin mb-2" />
              <p className="text-sm font-medium">Mengunggah bukti pembayaran...</p>
              {fileName && <p className="text-xs text-gray-500 mt-1">{fileName}</p>}
            </div>
          ) : paymentProofUrl ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-md p-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-green-800">
                    Bukti pembayaran berhasil diunggah
                  </p>
                  {fileName && (
                    <p className="text-xs text-green-700 truncate">{fileName}</p>
                  )}
                </div>
                <a
                  href={paymentProofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-900 underline shrink-0"
                >
                  Lihat
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {uploadedIsPdf ? (
                <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-md">
                  <FileText className="w-8 h-8 text-red-500 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {fileName || 'Dokumen Bukti Pembayaran (PDF)'}
                    </p>
                    <p className="text-xs text-gray-500">Klik &quot;Lihat&quot; untuk membuka file PDF</p>
                  </div>
                </div>
              ) : (
                <div className="flex justify-center bg-white border border-gray-200 rounded-md p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={paymentProofUrl}
                    alt="Preview bukti pembayaran"
                    className="max-h-64 w-auto rounded object-contain"
                  />
                </div>
              )}

              <div className="flex flex-wrap gap-2 justify-center sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => inputRef.current?.click()}
                >
                  <Upload className="w-4 h-4 mr-1.5" />
                  Ganti File
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleRemove}
                  className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4 mr-1.5" />
                  Hapus
                </Button>
              </div>
            </div>
          ) : (
            <label
              htmlFor="bukti_pembayaran"
              className="flex flex-col items-center justify-center w-full py-4 cursor-pointer text-center"
            >
              <Upload className="w-9 h-9 text-emerald-600 mb-2" />
              <span className="text-sm font-semibold text-emerald-700">
                Klik untuk memilih bukti transfer
              </span>
              <span className="text-xs text-gray-500 mt-1">
                JPG, PNG, atau PDF hingga 5MB
              </span>
            </label>
          )}
        </div>

        {displayError && (
          <p className="text-red-500 text-sm mt-2">{displayError}</p>
        )}
      </div>
    </div>
  )
}

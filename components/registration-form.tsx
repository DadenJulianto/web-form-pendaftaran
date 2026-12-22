'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import PersonalDataSection from './form-sections/personal-data-section'
import ParentDataSection from './form-sections/parent-data-section'
import DocumentUploadSection from './form-sections/document-upload-section'
import PaymentProofSection from './form-sections/payment-proof-section'
import SpmbInfoSection from './spmb-info-section'
import { SPMB_CONFIG } from '@/lib/spmb-config'

interface FormDataType {
  nama_lengkap: string
  jenis_kelamin: string
  tempat_lahir: string
  tanggal_lahir: string
  alamat: string
  jenjang: string
  asal_sekolah: string
  prestasi: string
  riwayat_penyakit: string
  alergi: string
  nama_ayah: string
  pekerjaan_ayah: string
  no_hp_ayah: string
  alamat_ayah: string
  nama_ibu: string
  pekerjaan_ibu: string
  no_hp_ibu: string
  alamat_ibu: string
  komitmen_spp: string
  ktp_ortu: string | null
  foto_santri: string | null
  kk: string | null
  ijazah: string | null
  bukti_pembayaran: string | null
}

export default function RegistrationForm({ onSubmit }: { onSubmit: (payload: { data: FormDataType }) => void }) {
  const [formData, setFormData] = useState<FormDataType>({
    nama_lengkap: '',
    jenis_kelamin: '',
    tempat_lahir: '',
    tanggal_lahir: '',
    alamat: '',
    jenjang: '',
    asal_sekolah: '',
    prestasi: '',
    riwayat_penyakit: '',
    alergi: '',
    nama_ayah: '',
    pekerjaan_ayah: '',
    no_hp_ayah: '',
    alamat_ayah: '',
    nama_ibu: '',
    pekerjaan_ibu: '',
    no_hp_ibu: '',
    alamat_ibu: '',
    komitmen_spp: '',
    ktp_ortu: null,
    foto_santri: null,
    kk: null,
    ijazah: null,
    bukti_pembayaran: null,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState<string>('')
  const [uploadingFields, setUploadingFields] = useState<Record<string, boolean>>({})

  const requiredFields: (keyof FormDataType)[] = [
    'nama_lengkap',
    'jenis_kelamin',
    'tempat_lahir',
    'tanggal_lahir',
    'alamat',
    'jenjang',
    'asal_sekolah',
    'nama_ayah',
    'no_hp_ayah',
    'nama_ibu',
    'no_hp_ibu',
    'komitmen_spp',
    'bukti_pembayaran',
  ]

  const fieldLabels: Record<string, string> = {
    nama_lengkap: 'Nama Lengkap',
    jenis_kelamin: 'Jenis Kelamin',
    tempat_lahir: 'Tempat Lahir',
    tanggal_lahir: 'Tanggal Lahir',
    alamat: 'Alamat Lengkap',
    jenjang: 'Jenjang',
    asal_sekolah: 'Asal Sekolah',
    nama_ayah: 'Nama Ayah',
    no_hp_ayah: 'Nomor HP Ayah',
    nama_ibu: 'Nama Ibu',
    no_hp_ibu: 'Nomor HP Ibu',
    komitmen_spp: 'Program Pembiayaan',
    bukti_pembayaran: 'Bukti Pembayaran',
  }

  const validateForm = (): string[] => {
    const newErrors: Record<string, string> = {}

    requiredFields.forEach((field) => {
      const value = formData[field]
      const isEmpty = typeof value === 'string' ? !value.trim() : !value
      if (isEmpty) {
        newErrors[field] =
          field === 'bukti_pembayaran'
            ? 'Bukti pembayaran wajib diunggah'
            : 'Bidang ini wajib diisi'
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors)
  }

  const scrollToField = (field: string) => {
    const el =
      document.getElementById(field) ||
      document.querySelector(`[name="${field}"]`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      if (el instanceof HTMLElement && el.focus) {
        el.focus({ preventScroll: true })
      }
    }
  }

  const [isSubmitting, setIsSubmitting] = useState(false)
  const uploadLoading = Object.values(uploadingFields).some(Boolean)

  const handleFileUpload = async (field: string, file: File) => {
    if (!file) return

    try {
      setSubmitError('')
      setUploadingFields((prev) => ({ ...prev, [field]: true }))
      const formDataUpload = new FormData()
      formDataUpload.append('file', file)
      formDataUpload.append('upload_preset', 'pstb_upload')

      const isPdf =
        file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
      const resourceType = isPdf ? 'auto' : 'image'
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/dzlrhfivk/${resourceType}/upload`,
        {
          method: 'POST',
          body: formDataUpload,
        }
      )

      const responseData = await response.json()

      if (!response.ok) {
        throw new Error(responseData.error?.message || `Upload gagal (HTTP ${response.status})`)
      }

      if (!responseData.secure_url) {
        throw new Error('URL file dari Cloudinary tidak ditemukan.')
      }

      setFormData((prev) => ({
        ...prev,
        [field]: responseData.secure_url,
      }))
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    } catch (error: any) {
      console.error('Upload error:', error)
      const message = error.message || 'Upload gagal'
      setErrors((prev) => ({
        ...prev,
        [field]: message,
      }))
      setSubmitError(`Gagal mengunggah ${fieldLabels[field] || field}: ${message}`)
    } finally {
      setUploadingFields((prev) => ({ ...prev, [field]: false }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')

    const invalidFields = validateForm()
    if (invalidFields.length > 0) {
      const missingLabels = invalidFields
        .map((field) => fieldLabels[field] || field)
        .join(', ')
      setSubmitError(`Mohon lengkapi bidang wajib berikut: ${missingLabels}.`)
      scrollToField(invalidFields[0])
      return
    }

    setIsSubmitting(true)
    try {
      const payloadData = {
        ...formData,
        ktp_ortu: formData.ktp_ortu ?? '',
        foto_santri: formData.foto_santri ?? '',
        kk: formData.kk ?? '',
        ijazah: formData.ijazah ?? '',
        bukti_pembayaran: formData.bukti_pembayaran ?? '',
        created_at: new Date().toISOString(),
      }

      const response = await fetch('https://sheetdb.io/api/v1/vj4mrevkrxpym', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: payloadData,
        }),
      })

      const rawText = await response.text()
      let responseBody: any = null
      try {
        responseBody = rawText ? JSON.parse(rawText) : null
      } catch {
        responseBody = rawText
      }

      if (!response.ok) {
        const detail =
          (responseBody && typeof responseBody === 'object'
            ? responseBody.error || responseBody.message
            : responseBody) || `HTTP ${response.status}`
        console.error('SheetDB submit failed:', {
          status: response.status,
          body: responseBody,
        })
        throw new Error(`SheetDB menolak pengiriman (${response.status}): ${detail}`)
      }

      onSubmit({ data: formData })
    } catch (error: any) {
      console.error('Submit error:', error)
      setSubmitError(
        error?.message || 'Gagal mengirim data ke server. Periksa koneksi internet Anda lalu coba lagi.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
    if (submitError) {
      setSubmitError('')
    }
  }

  return (
    <Card className="shadow-xl">
      <CardHeader className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white rounded-t-lg py-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <div className="bg-white p-2 rounded-full shadow-md shrink-0">
            <Image
              src="/logo-utama.png"
              alt={`Logo ${SPMB_CONFIG.schoolName}`}
              width={64}
              height={64}
              className="w-16 h-16 object-contain"
            />
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200 mb-1">
              Panitia Penerimaan Santri Baru · TA {SPMB_CONFIG.academicYear}
            </p>
            <CardTitle className="text-2xl sm:text-3xl font-bold">
              {SPMB_CONFIG.unitTitle} {SPMB_CONFIG.schoolName}
            </CardTitle>
            <p className="text-emerald-100 mt-1 text-sm italic">
              &ldquo;{SPMB_CONFIG.tagline}&rdquo;
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* SPMB Information Summary */}
          <SpmbInfoSection />

          {/* Personal Data Section */}
          <PersonalDataSection
            data={formData}
            errors={errors}
            onChange={handleChange}
          />

          <div className="border-t pt-8" />

          {/* Parent Data Section */}
          <ParentDataSection
            data={formData}
            errors={errors}
            onChange={handleChange}
          />

          <div className="border-t pt-8" />

          {/* Document Upload Section */}
          <DocumentUploadSection
            documents={{
              ktp_ortu: formData.ktp_ortu,
              foto_santri: formData.foto_santri,
              kk: formData.kk,
              ijazah: formData.ijazah
            }}
            onFileChange={(docType, file) => {
              if (file) {
                handleFileUpload(docType, file)
              }
            }}
          />

          <div className="border-t pt-8" />

          {/* Payment Proof Section */}
          <PaymentProofSection
            paymentProofUrl={formData.bukti_pembayaran}
            namaLengkap={formData.nama_lengkap}
            jenjang={formData.jenjang}
            error={errors.bukti_pembayaran}
            isUploading={Boolean(uploadingFields.bukti_pembayaran)}
            onFileUpload={(file) => handleFileUpload('bukti_pembayaran', file)}
            onRemove={() => handleChange('bukti_pembayaran', null)}
          />

          {/* Submit Error Banner */}
          {submitError && (
            <div
              role="alert"
              className="p-4 rounded-lg border border-red-300 bg-red-50 text-sm text-red-800"
            >
              <p className="font-semibold mb-0.5">Pendaftaran belum dapat dikirim</p>
              <p>{submitError}</p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-center pt-2">
            <Button
              type="submit"
              disabled={isSubmitting || uploadLoading}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-lg px-12 py-6 rounded-lg font-semibold shadow-lg disabled:opacity-60"
            >
              {isSubmitting
                ? 'Mengirim...'
                : uploadLoading
                  ? 'Mengunggah file...'
                  : 'Daftar Sekarang'}
            </Button>
          </div>
        </form>

        {/* Institutional Motto & Footer */}
        <footer className="mt-10 pt-6 border-t border-gray-200 text-center space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
            {SPMB_CONFIG.schoolName}
          </p>
          <p className="text-xs font-semibold text-gray-700">
            {SPMB_CONFIG.mottoEn}
          </p>
          <p className="text-xs italic text-gray-500">
            &ldquo;{SPMB_CONFIG.mottoId}&rdquo;
          </p>
          <p className="text-xs text-gray-500 pt-2">
            {SPMB_CONFIG.offlineService.office} · {SPMB_CONFIG.offlineService.address}
          </p>
        </footer>
      </CardContent>
    </Card>
  )
}

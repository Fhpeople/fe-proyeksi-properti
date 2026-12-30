import { useEffect, useState } from "react"
import type { FormValues } from "./types"
import FormProperti from "./components/FormProperti"
import { validasi } from "./validasi"
import DaftarHasil from "./components/DaftarHasil"
import { hitungProyeksi } from "./hitung"
import Ringkasan from "./components/Ringkasan"

const nilaiKosong: FormValues = {
  hargaAwal: '',
  tahunAwal: '',
  kenaikan: '',
}

const KUNCI = 'isian-properti'

function bacaIsian(): FormValues {
  try {
    const tersimpan = localStorage.getItem(KUNCI)

    return tersimpan ? { ...nilaiKosong, ...JSON.parse(tersimpan)}: nilaiKosong
  } catch {
    return nilaiKosong
  }
}

function App() {
  const [form, setForm] = useState<FormValues>(bacaIsian)

  useEffect(() => {localStorage.setItem(KUNCI, JSON.stringify(form))
  }, [form])

  const errors = validasi(form)
  const lengkap = Object.values(form).every((isi) => isi !== '')
  const valid = lengkap && Object.keys(errors).length === 0
  const hasil = valid ? hitungProyeksi(form) : []

  function ubahIsian(name: keyof FormValues, value: string) {
    setForm({ ...form, [name]: value })
  }
  
  return (
    <main className="app">
      <h1>Proyeksi Nilai Properti</h1>
      <FormProperti form={form} errors={errors} onChange={ubahIsian} />
      {valid && (
        <>
        <DaftarHasil hasil={hasil} />
        <Ringkasan
        hargaAwal={Number(form.hargaAwal)}
        nilaiAkhir={hasil[hasil.length - 1].nilai} />
        </>
  )}
    </main>
  )
}

export default App
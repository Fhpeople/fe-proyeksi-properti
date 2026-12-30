import type { FormValues } from "./types";

export type HasilTahunan = {
    tahun: number
    nilai: number
}

export function hitungProyeksi(form: FormValues): HasilTahunan[] {
    const harga = Number(form.hargaAwal)
    const tahunAwal = Number(form.tahunAwal)
    const persen = Number(form.kenaikan) / 100

    const hasil: HasilTahunan[] = []
    let nilai = harga

    for (let i = 1; i <= 5; i++) {
        nilai = nilai * (1 + persen)
        hasil.push({tahun: tahunAwal + i, nilai})
    }

    return hasil
}
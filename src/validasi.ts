import type { FormValues } from "./types";

export type FormErrors = Partial<FormValues>

export function validasi(form: FormValues): FormErrors {
    const errors: FormErrors = {}

    if (form.hargaAwal !== '' && Number(form.hargaAwal) <= 0) {
        errors.hargaAwal = 'Harga awal harus lebih dari 0.'
    }

    const tahun = Number(form.tahunAwal)
    if (form.tahunAwal !== '' && (!Number.isInteger(tahun) || tahun <= 0)) {
        errors.tahunAwal = 'Tahun awal harus bilangan bulat positif.'
    }

    const kenaikan = Number(form.kenaikan)
    if (form.kenaikan !== '' && (kenaikan < 0 || kenaikan > 100)) {
        errors.kenaikan = 'Kenaikan harus antara 0 sampai 100%.'
    }

    return errors;
}
import type { FormValues } from "../types";
import type { FormErrors } from "../validasi";

type Props = {
    form: FormValues
    errors: FormErrors
    onChange: (name: keyof FormValues, value: string) => void
}

function FormProperti({ form, errors, onChange }: Props) {
    return (
        <section className="card">
            <label className="field">Harga awal (Rp)
                <input
                type="number"
                value={form.hargaAwal}
                onChange={(e) => onChange('hargaAwal', e.target.value)} />
                {errors.hargaAwal && <span className="error">{errors.hargaAwal}</span>}
            </label>

            <label className="field">Tahun awal
                <input
                type="number"
                value={form.tahunAwal}
                onChange={(e) => onChange('tahunAwal', e.target.value)} />
                {errors.tahunAwal && <span className="error">{errors.tahunAwal}</span>}
            </label>

            <label className="field">Kenaikan per tahun (%)
                <input
                type="number"
                value={form.kenaikan}
                onChange={(e) => onChange('kenaikan', e.target.value)} />
                {errors.kenaikan && <span className="error">{errors.kenaikan}</span>}
            </label>
        </section>
    )
}

export default FormProperti
import { formatRupiah } from "../format";

type Props = {
    hargaAwal: number
    nilaiAkhir: number
}

function Ringkasan({hargaAwal, nilaiAkhir}: Props) {
    const totalKenaikan = nilaiAkhir - hargaAwal

    return (
        <section className="card summary">
            <p>Total kenaikan selama 5 tahun</p>
            <strong>{formatRupiah(totalKenaikan)}</strong>
        </section>
    )
}

export default Ringkasan
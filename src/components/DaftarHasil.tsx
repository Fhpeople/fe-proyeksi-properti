import type { HasilTahunan } from "../hitung";
import { formatRupiah } from "../format";

type Props = {
    hasil: HasilTahunan[]
}

function DaftarHasil({ hasil }: Props) {
    return (
        <section className="card">
            <table>
                <thead>
                    <tr>
                        <th>Tahun</th>
                        <th>Nilai Properti</th>
                    </tr>
                </thead>
                <tbody>
                    {hasil.map((baris) => (
                        <tr key={baris.tahun}>
                            <td>{baris.tahun}</td>
                            <td>{formatRupiah(baris.nilai)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}

export default DaftarHasil
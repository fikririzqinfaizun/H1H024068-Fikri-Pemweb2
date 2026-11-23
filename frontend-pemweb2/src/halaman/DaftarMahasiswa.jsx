import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    ambilDaftarMahasiswa,
    hapusMahasiswa
} from '../api/layananMahasiswa'

export default function DaftarMahasiswa() {
    const [daftar, setDaftar] = useState([])
    const [meta, setMeta] = useState(null)
    const [halaman, setHalaman] = useState(1)
    const [cari, setCari] = useState('')
    const [sedangMemuat, setSedangMemuat] = useState(false)
    const [pesanGalat, setPesanGalat] = useState('')
    const [menghapusId, setMenghapusId] = useState(null)
    const [refresh, setRefresh] = useState(0)

    useEffect(() => {
        let dibatalkan = false

        async function muatData() {
            setSedangMemuat(true)
            setPesanGalat('')

            try {
                const hasil = await ambilDaftarMahasiswa({
                    halaman: halaman,
                    cari: cari,
                    per_halaman: 10,
                })

                if (dibatalkan === false) {
                    setDaftar(hasil.data)
                    setMeta(hasil.meta)
                }
            } catch (galat) {
                if (dibatalkan === false) {
                    setPesanGalat('Gagal memuat data mahasiswa')
                }
            } finally {
                if (dibatalkan === false) {
                    setSedangMemuat(false)
                }
            }
        }

        const penunda = setTimeout(muatData, 400)

        return () => {
            dibatalkan = true
            clearTimeout(penunda)
        }
    }, [halaman, cari, refresh])

    async function tanganiHapus(mahasiswa) {
        const konfirmasi = window.confirm(
            `Apakah kamu yakin ingin menghapus mahasiswa ${mahasiswa.nama} dengan NIM ${mahasiswa.nim}?`
        )

        if (!konfirmasi) {
            return
        }

        setMenghapusId(mahasiswa.id)
        setPesanGalat('')

        try {
            await hapusMahasiswa(mahasiswa.id)

            alert('Data mahasiswa berhasil dihapus.')

            // Jika data yang dihapus merupakan satu-satunya
            // data pada halaman saat ini, kembali ke halaman sebelumnya.
            if (daftar.length === 1 && halaman > 1) {
                setHalaman(halaman - 1)
            } else {
                // Memuat ulang daftar dari backend.
                setRefresh((sebelumnya) => sebelumnya + 1)
            }
        } catch (galat) {
            setPesanGalat(
                galat.response?.data?.pesan ||
                'Gagal menghapus data mahasiswa.'
            )
        } finally {
            setMenghapusId(null)
        }
    }

    return (
        <div style={{ maxWidth: 900, margin: '40px auto' }}>
            <h1>Daftar Mahasiswa</h1>

            <Link
                to="/mahasiswa/tambah"
                style={{
                    display: 'inline-block',
                    margin: '10px 0 20px',
                    padding: '10px 18px',
                    backgroundColor: '#2563eb',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '6px'
                }}
            >
                + Tambah Mahasiswa
            </Link>

            <input
                type="search"
                placeholder="Cari nama atau NIM"
                value={cari}
                onChange={(peristiwa) => {
                    setHalaman(1)
                    setCari(peristiwa.target.value)
                }}
            />

            {sedangMemuat && <p>Memuat data</p>}

            {pesanGalat && (
                <p style={{ color: 'crimson' }}>
                    {pesanGalat}
                </p>
            )}

            {sedangMemuat === false && daftar.length === 0 && (
                <p>Data tidak ditemukan</p>
            )}

            <table
                border="1"
                cellPadding="8"
                style={{ width: '100%', marginTop: 16 }}
            >
                <thead>
                    <tr>
                        <th>NIM</th>
                        <th>Nama</th>
                        <th>Angkatan</th>
                        <th>IPK</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {daftar.map((mahasiswa) => (
                        <tr key={mahasiswa.id}>
                            <td>{mahasiswa.nim}</td>
                            <td>{mahasiswa.nama}</td>
                            <td>{mahasiswa.angkatan}</td>
                            <td>{mahasiswa.ipk}</td>
                            <td>
                                <button
                                    onClick={() => tanganiHapus(mahasiswa)}
                                    disabled={menghapusId !== null}
                                    style={{
                                        padding: '6px 12px',
                                        backgroundColor: '#dc2626',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {menghapusId === mahasiswa.id
                                        ? 'Menghapus...'
                                        : 'Hapus'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {meta && (
                <div style={{ marginTop: 16 }}>
                    <button
                        onClick={() => setHalaman(halaman - 1)}
                        disabled={meta.halaman <= 1}
                    >
                        Sebelumnya
                    </button>

                    <span style={{ margin: '0 12px' }}>
                        Halaman {meta.halaman} dari {meta.total_halaman}
                    </span>

                    <button
                        onClick={() => setHalaman(halaman + 1)}
                        disabled={meta.halaman >= meta.total_halaman}
                    >
                        Berikutnya
                    </button>
                </div>
            )}
        </div>
    )
}

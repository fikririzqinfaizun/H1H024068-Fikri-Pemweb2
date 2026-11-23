import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    ambilDaftarProgramStudi,
    simpanMahasiswa
} from '../api/layananMahasiswa'

function TambahMahasiswa() {
    const navigate = useNavigate()

    const [programStudi, setProgramStudi] = useState([])
    const [memuatProgramStudi, setMemuatProgramStudi] = useState(true)
    const [memuat, setMemuat] = useState(false)
    const [pesan, setPesan] = useState('')
    const [galat, setGalat] = useState({})

    const [form, setForm] = useState({
        program_studi_id: '',
        nim: '',
        nama: '',
        email: '',
        angkatan: '',
        ipk: '0',
        aktif: true
    })

    useEffect(() => {
        async function muatProgramStudi() {
            try {
                const respons = await ambilDaftarProgramStudi()
                setProgramStudi(respons.data || [])
            } catch (error) {
                setPesan(
                    error.response?.data?.pesan ||
                    'Gagal mengambil daftar program studi.'
                )
            } finally {
                setMemuatProgramStudi(false)
            }
        }

        muatProgramStudi()
    }, [])

    function tanganiPerubahan(event) {
        const { name, value, type, checked } = event.target

        setForm((sebelumnya) => ({
            ...sebelumnya,
            [name]: type === 'checkbox' ? checked : value
        }))

        setGalat((sebelumnya) => ({
            ...sebelumnya,
            [name]: ''
        }))

        setPesan('')
    }

    async function tanganiSubmit(event) {
        event.preventDefault()

        setMemuat(true)
        setPesan('')
        setGalat({})

        const data = {
            ...form,
            program_studi_id: Number(form.program_studi_id),
            angkatan: Number(form.angkatan),
            ipk: Number(form.ipk)
        }

        try {
            await simpanMahasiswa(data)

            alert('Data mahasiswa berhasil ditambahkan.')
            navigate('/mahasiswa')
        } catch (error) {
            const respons = error.response?.data

            setPesan(
                respons?.pesan ||
                'Terjadi kesalahan saat menyimpan data mahasiswa.'
            )

            // Mengubah nama field dari backend agar sesuai
            // dengan nama field yang digunakan pada formulir React.
            if (Array.isArray(respons?.galat)) {
                const daftarGalat = {}

                respons.galat.forEach((item) => {
                    const namaField = String(item.field).toLowerCase()

                    const pemetaanField = {
                        programstudiid: 'program_studi_id',
                        nim: 'nim',
                        nama: 'nama',
                        email: 'email',
                        angkatan: 'angkatan',
                        ipk: 'ipk',
                        aktif: 'aktif'
                    }

                    const namaFieldFrontend =
                        pemetaanField[namaField] || namaField

                    daftarGalat[namaFieldFrontend] = item.pesan
                })

                setGalat(daftarGalat)
            }
        } finally {
            setMemuat(false)
        }
    }

    return (
        <div style={{
            maxWidth: '700px',
            margin: '30px auto',
            padding: '24px',
            fontFamily: 'Arial, sans-serif'
        }}>
            <h1>Tambah Mahasiswa</h1>

            <p>
                Lengkapi formulir berikut untuk menambahkan data mahasiswa.
            </p>

            {pesan && (
                <div style={{
                    backgroundColor: '#fee2e2',
                    color: '#991b1b',
                    padding: '12px',
                    marginBottom: '16px',
                    borderRadius: '6px'
                }}>
                    {pesan}
                </div>
            )}

            {memuatProgramStudi ? (
                <p>Memuat daftar program studi...</p>
            ) : (
                <form onSubmit={tanganiSubmit}>
                    <div style={{ marginBottom: '16px' }}>
                        <label>Program Studi</label>

                        <select
                            name="program_studi_id"
                            value={form.program_studi_id}
                            onChange={tanganiPerubahan}
                            required
                            style={gayaInput}
                        >
                            <option value="">Pilih Program Studi</option>

                            {programStudi.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.kode} - {item.nama} ({item.jenjang})
                                </option>
                            ))}
                        </select>

                        {galat.program_studi_id && (
                            <PesanGalat pesan={galat.program_studi_id} />
                        )}
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label>NIM</label>

                        <input
                            type="text"
                            name="nim"
                            value={form.nim}
                            onChange={tanganiPerubahan}
                            style={gayaInput}
                            required
                        />

                        {galat.nim && (
                            <PesanGalat pesan={galat.nim} />
                        )}
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label>Nama Lengkap</label>

                        <input
                            type="text"
                            name="nama"
                            value={form.nama}
                            onChange={tanganiPerubahan}
                            style={gayaInput}
                            required
                        />

                        {galat.nama && (
                            <PesanGalat pesan={galat.nama} />
                        )}
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={tanganiPerubahan}
                            style={gayaInput}
                            required
                        />

                        {galat.email && (
                            <PesanGalat pesan={galat.email} />
                        )}
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label>Angkatan</label>

                        <input
                            type="number"
                            name="angkatan"
                            value={form.angkatan}
                            onChange={tanganiPerubahan}
                            min="2000"
                            max="2100"
                            style={gayaInput}
                            required
                        />

                        {galat.angkatan && (
                            <PesanGalat pesan={galat.angkatan} />
                        )}
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label>IPK</label>

                        <input
                            type="number"
                            name="ipk"
                            value={form.ipk}
                            onChange={tanganiPerubahan}
                            min="0"
                            max="4"
                            step="0.01"
                            style={gayaInput}
                        />

                        {galat.ipk && (
                            <PesanGalat pesan={galat.ipk} />
                        )}
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label>
                            <input
                                type="checkbox"
                                name="aktif"
                                checked={form.aktif}
                                onChange={tanganiPerubahan}
                            />
                            {' '}Mahasiswa Aktif
                        </label>

                        {galat.aktif && (
                            <PesanGalat pesan={galat.aktif} />
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={memuat || programStudi.length === 0}
                    >
                        {memuat ? 'Menyimpan...' : 'Simpan Mahasiswa'}
                    </button>

                    {' '}

                    <Link to="/mahasiswa">
                        Kembali
                    </Link>
                </form>
            )}
        </div>
    )
}

function PesanGalat({ pesan }) {
    return (
        <p style={{
            color: '#dc2626',
            fontSize: '13px',
            marginTop: '5px'
        }}>
            {pesan}
        </p>
    )
}

const gayaInput = {
    display: 'block',
    width: '100%',
    padding: '10px',
    marginTop: '6px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    boxSizing: 'border-box'
}

export default TambahMahasiswa

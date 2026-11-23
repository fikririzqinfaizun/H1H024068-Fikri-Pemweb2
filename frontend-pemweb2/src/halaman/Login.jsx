import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/layananAuth'

export default function Login() {
    const [email, setEmail] = useState('')
    const [kataSandi, setKataSandi] = useState('')
    const [pesanGalat, setPesanGalat] = useState('')
    const [sedangMemuat, setSedangMemuat] = useState(false)

    const navigasi = useNavigate()

    async function tanganiKirim(peristiwa) {
        peristiwa.preventDefault()

        setPesanGalat('')
        setSedangMemuat(true)

        try {
            // Login dan penyimpanan token ditangani layananAuth.js
            await login(email, kataSandi)

            // Berpindah ke halaman mahasiswa setelah login berhasil
            navigasi('/mahasiswa')
        } catch (galat) {
            if (galat.response) {
                setPesanGalat(
                    galat.response.data.pesan || 'Login gagal'
                )
            } else {
                setPesanGalat('Tidak dapat menghubungi server')
            }
        } finally {
            setSedangMemuat(false)
        }
    }

    return (
        <div style={{ maxWidth: 360, margin: '80px auto' }}>
            <h1>Masuk</h1>

            {pesanGalat && (
                <p style={{ color: 'crimson' }}>
                    {pesanGalat}
                </p>
            )}

            <form onSubmit={tanganiKirim}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(peristiwa) =>
                            setEmail(peristiwa.target.value)
                        }
                        required
                    />
                </div>

                <div>
                    <label htmlFor="kata-sandi">Kata Sandi</label>
                    <input
                        id="kata-sandi"
                        type="password"
                        value={kataSandi}
                        onChange={(peristiwa) =>
                            setKataSandi(peristiwa.target.value)
                        }
                        required
                    />
                </div>

                <button type="submit" disabled={sedangMemuat}>
                    {sedangMemuat ? 'Memproses' : 'Masuk'}
                </button>
            </form>
        </div>
    )
}

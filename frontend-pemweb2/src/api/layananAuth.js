import klien from './klien'
import konfigurasi from './konfigurasiBackend'

// Login sesuai backend aktif
export async function login(email, kataSandi) {
    const dataLogin = konfigurasi.nama === 'LARAVEL'
        ? {
            email: email,
            password: kataSandi,
        }
        : {
            email: email,
            kata_sandi: kataSandi,
        }

    const respons = await klien.post('/auth/login', dataLogin)

    // Menyimpan token sesuai backend aktif
    const token = respons.data.data.token

    sessionStorage.setItem(
        konfigurasi.namaToken,
        token
    )

    return respons.data
}

// Mengambil profil pengguna
export async function ambilProfil() {
    const respons = await klien.get('/auth/profil')
    return respons.data
}

// Logout pengguna
export async function logout() {
    try {
        const respons = await klien.post('/auth/logout')
        return respons.data
    } finally {
        sessionStorage.removeItem(konfigurasi.namaToken)
    }
}

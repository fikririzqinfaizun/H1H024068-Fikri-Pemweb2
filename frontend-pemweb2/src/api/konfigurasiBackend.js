const backendAktif = (
    import.meta.env.VITE_BACKEND || 'FIBER'
).toUpperCase()

const daftarBackend = {
    FIBER: {
        nama: 'FIBER',
        baseURL: import.meta.env.VITE_API_FIBER,
        namaToken: 'token_fiber',
    },
    LARAVEL: {
        nama: 'LARAVEL',
        baseURL: import.meta.env.VITE_API_LARAVEL,
        namaToken: 'token_laravel',
    },
}

const konfigurasi = daftarBackend[backendAktif]

if (!konfigurasi) {
    throw new Error(`Backend ${backendAktif} tidak dikenal`)
}

if (!konfigurasi.baseURL) {
    throw new Error(`URL API ${backendAktif} belum dikonfigurasi`)
}

export default konfigurasi

import axios from 'axios'
import konfigurasi from './konfigurasiBackend'

// Membuat instance Axios sesuai backend aktif
const klien = axios.create({
    baseURL: konfigurasi.baseURL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    timeout: 10000,
})

// Request Interceptor
// Mengambil token sesuai backend yang sedang digunakan
klien.interceptors.request.use(
    (konfigurasiRequest) => {
        const token = sessionStorage.getItem(
            konfigurasi.namaToken
        )

        if (token) {
            konfigurasiRequest.headers.Authorization = `Bearer ${token}`
        }

        return konfigurasiRequest
    },
    (error) => Promise.reject(error)
)

// Response Interceptor
// Menghapus token backend aktif jika autentikasi tidak valid
klien.interceptors.response.use(
    (respons) => respons,
    (error) => {
        if (error.response?.status === 401) {
            sessionStorage.removeItem(konfigurasi.namaToken)
            window.location.href = '/login'
        }

        return Promise.reject(error)
    }
)

export default klien

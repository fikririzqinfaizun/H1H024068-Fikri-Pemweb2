import { Navigate } from 'react-router-dom'
import konfigurasi from '../api/konfigurasiBackend'

export default function RuteTerlindungi({ children }) {
    const token = sessionStorage.getItem(
        konfigurasi.namaToken
    )

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return children
}

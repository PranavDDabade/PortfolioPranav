import { BrowserRouter } from 'react-router-dom'
import AdminPage from './AdminPage'

export default function AdminApp() {
  return (
    <BrowserRouter>
      <div className="admin">
        <AdminPage />
      </div>
    </BrowserRouter>
  )
}

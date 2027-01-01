import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
)

// Built pages already contain their HTML. In development, and on /admin, the root has no elements yet.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

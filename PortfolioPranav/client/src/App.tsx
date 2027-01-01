import { Suspense, lazy } from 'react'
import { findProject } from './content/projects'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectPage from './pages/ProjectPage'

// Loaded only on /admin, so visitors never download it.
const AdminApp = lazy(() => import('./pages/AdminApp'))

/** Each address is its own HTML file, so pages link with plain anchors and need no client router. */
export default function App({ path }: { path: string }) {
  const clean = path.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  if (clean === '/' || clean === '/index') return <HomePage />
  if (clean === '/admin') {
    return (
      <Suspense fallback={null}>
        <AdminApp />
      </Suspense>
    )
  }
  const project = findProject(clean.replace(/^\/work\//, ''))
  return project && clean.startsWith('/work/') ? <ProjectPage project={project} /> : <NotFoundPage />
}

import { LaptopFrame } from '../components/Devices'
import { Layout } from '../components/Layout'

export default function NotFoundPage() {
  return (
    <Layout>
      <section className="wrap case-head not-found">
        <div>
          <h1>This page doesn’t exist</h1>
          <p className="lead">The link may be old or mistyped. My projects are all on the home page.</p>
          <div className="actions">
            <a href="/#work" className="button button-solid">
              View my work
            </a>
          </div>
        </div>
        <div className="not-found-laptop" aria-hidden="true">
          <LaptopFrame>
            <p>404</p>
          </LaptopFrame>
        </div>
      </section>
    </Layout>
  )
}

import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="brand-icon"><span>404</span></span>
      <h1>This page isn't on your list.</h1>
      <p>The address may be wrong, or the page may have moved.</p>
      <Link className="button button-primary" to="/">Back to dashboard</Link>
    </main>
  )
}
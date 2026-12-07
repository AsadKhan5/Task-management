import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>Looks like this page took a day off.</h1>
      <p>The address may be wrong, or the page may have moved.</p>
      <Link className="button button-primary" to="/">Back to your tasks</Link>
    </main>
  )
}
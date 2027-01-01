import { Link } from "react-router-dom"

export function NotFound() {
  return <main className="grid min-h-screen place-content-center gap-6">
    <h1>Page not found</h1>
    <Link className="cosmic-button" to="/">Return home</Link>
  </main>
}

import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Nav from '../components/Nav'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="container p-4 md:p-6">
        <Component {...pageProps} />
      </main>
    </div>
  )
}

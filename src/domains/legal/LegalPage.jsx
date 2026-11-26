import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import Footer from '../../shared/components/Footer/Footer'
import Header from '../../shared/components/Header/Header'
import './LegalPage.css'

const API_ORIGIN = 'https://api.kuthako.com'

export default function LegalPage({ slug }) {
  const [document, setDocument] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    const loadDocument = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(`${API_ORIGIN}/api/v1/legal/${slug}`, {
          signal: controller.signal,
        })
        const result = await response.json()

        if (!response.ok || result?.status !== 'success' || !result?.data?.sections) {
          throw new Error(result?.message || 'This legal document is temporarily unavailable.')
        }

        setDocument(result.data)
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setError(loadError.message || 'This legal document is temporarily unavailable.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadDocument()
    return () => controller.abort()
  }, [slug])

  useEffect(() => {
    if (document) {
      globalThis.document.title = `${document.title} | KuthaKo`
      const description = globalThis.document.querySelector('meta[name="description"]')
      description?.setAttribute('content', document.intro)
    }
  }, [document])

  return (
    <>
      <Header />
      <main className="legal-page">
        <div className="legal-shell">
          <Link className="legal-back" to="/">← Back to KuthaKo</Link>
          {loading ? <p className="legal-state" role="status">Loading document…</p> : null}
          {!loading && error ? <section className="legal-state legal-error" role="alert">
            <h1>Document unavailable</h1>
            <p>{error}</p>
            <button type="button" onClick={() => window.location.reload()}>Try again</button>
          </section> : null}
          {document ? <>
            <section className="legal-hero">
              <p className="legal-eyebrow">KuthaKo · Legal</p>
              <h1>{document.title}</h1>
              <p className="legal-intro">{document.intro}</p>
              <p className="legal-version">Version {document.version} · Effective {document.effectiveDate}</p>
            </section>
            <div className="legal-sections">
              {document.sections.map(section => <section className="legal-section" key={section.id}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph, index) => <p key={`${section.id}-${index}`}>
                  {paragraph.split(/(https:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.\w+)/g).map((part, partIndex) => {
                    if (part.startsWith('https://')) {
                      return <a href={part} key={partIndex}>{part}</a>
                    }
                    if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(part)) {
                      return <a href={`mailto:${part}`} key={partIndex}>{part}</a>
                    }
                    return part
                  })}
                </p>)}
              </section>)}
            </div>
            <p className="legal-contact">Privacy questions, requests, or complaints: <a href={`mailto:${document.contactEmail}`}>{document.contactEmail}</a></p>
            <div className="legal-crosslinks">
              <Link to={slug === 'privacy-policy' ? '/terms' : '/privacy'}>
                Read the {slug === 'privacy-policy' ? 'Terms of Service' : 'Privacy Policy'}
              </Link>
              <a href={`${API_ORIGIN}/account-deletion`}>Request account deletion</a>
            </div>
          </> : null}
        </div>
      </main>
      <Footer />
    </>
  )
}

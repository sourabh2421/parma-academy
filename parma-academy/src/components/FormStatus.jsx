import { seoConfig } from '../seo/seoConfig.js'

// WhatsApp number already published on the site (App.jsx / ContactPage.jsx).
const WHATSAPP_URL = 'https://wa.me/918853810084'

/**
 * Inline success/error status for forms (replaces alert()).
 * status: { type: 'success' | 'error', message: string } | null
 * On error, shows the school's published email / WhatsApp as a fallback.
 */
function FormStatus({ status, fallbackSubject }) {
  if (!status) return null

  const isSuccess = status.type === 'success'
  const mailto = `mailto:${seoConfig.email}?subject=${encodeURIComponent(fallbackSubject)}`

  return (
    <div
      role={isSuccess ? 'status' : 'alert'}
      aria-live="polite"
      className={`mt-6 rounded-2xl border px-5 py-4 text-sm ${
        isSuccess
          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
          : 'border-red-200 bg-red-50 text-red-900'
      }`}
    >
      <p className="font-semibold">{isSuccess ? 'Submitted' : 'Not submitted'}</p>
      <p className="mt-1">{status.message}</p>
      {!isSuccess && (
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-semibold">
          <a href={mailto} className="underline hover:no-underline">
            Email the school
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="underline hover:no-underline"
          >
            Message on WhatsApp
          </a>
        </p>
      )}
    </div>
  )
}

export default FormStatus

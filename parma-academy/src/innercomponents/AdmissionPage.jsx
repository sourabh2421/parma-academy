import { useRef, useState } from 'react'
import SEO from '../components/SEO.jsx'
import emailjs from '@emailjs/browser'
import { seoConfig } from '../seo/seoConfig.js'
import FormStatus from '../components/FormStatus.jsx'
import {
  FORM_UNAVAILABLE_MESSAGE,
  isEmailJsConfigured,
} from '../services/formSubmission.js'

function AdmissionPage() {
  const form = useRef()
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)
  const emailConfigured = isEmailJsConfigured(
    import.meta.env.VITE_ADMISSION_TEMPLATE_ID,
  )
  const canonicalUrl = `${seoConfig.siteUrl}/admission-ayodhya`

  const admissionSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'School Admissions | Parma Academy Ayodhya',
    url: canonicalUrl,
    description:
      'Apply to Parma Academy, a premier ICSE school in Ayodhya. Submit the online admission form for Pre-School to Grade 12.',
    mainEntity: {
      '@type': ['EducationalOrganization', 'School'],
      name: seoConfig.schoolName,
      url: seoConfig.siteUrl,
      telephone: seoConfig.phone,
      email: seoConfig.email,
    },
  }

  const sendEmail = (e) => {
    e.preventDefault()
    if (submitting) return

    const formData = new FormData(form.current)
    const honeypot = formData.get('website_url')
    if (honeypot) {
      // Anti-bot honeypot triggered: silently drop. Never show a fake
      // success message — a real user must not be misled into thinking
      // their form was sent when it was not.
      return
    }

    if (!emailConfigured) {
      setStatus({ type: 'error', message: FORM_UNAVAILABLE_MESSAGE })
      return
    }

    setStatus(null)
    setSubmitting(true)
    emailjs
      .sendForm(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_ADMISSION_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAIL_PUBLIC_KEY,
      )
      .then(() => {
        setStatus({
          type: 'success',
          message:
            'Admission form submitted successfully. The school will contact you soon.',
        })
        e.target.reset()
      })
      .catch((error) => {
        console.error(error)
        setStatus({
          type: 'error',
          message:
            'Something went wrong and your form was not sent. Please try again, or contact the school directly below.',
        })
      })
      .finally(() => {
        setSubmitting(false)
      })
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <SEO
        title="School Admissions 2026-27 | Parma Academy Ayodhya"
        description="Apply to Parma Academy, a premier ICSE school in Ayodhya for session 2026-27. Admissions open from Pre-School to Grade 12. Submit the online application form today."
        canonicalUrl={canonicalUrl}
        ogImage={`${seoConfig.siteUrl}/og-image.jpg`}
        schema={admissionSchema}
      />
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
            Admission
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">
            Start Your Admission Journey at Parma Academy
          </h1>
          <p className="mt-6 text-base text-slate-600">
            Admissions are open from pre-school to grade 12. Our team guides
            parents through the application process, required documents, and
            campus visits.
          </p>
          <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-5 text-sm text-emerald-900">
            Contact our admissions team at +91 7007178570 or visit the campus for
            a personalized tour.
          </div>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          {/* Anti-bot honeypot field */}
          <div style={{ display: 'none' }} aria-hidden="true">
            <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
            Student Admission Form
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900">
            Student details
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Student Name
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none"
                type="text"
                name="student_name"
                required
                maxLength={100}
                placeholder="Student full name"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Date of Birth
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none"
                type="date"
                name="dob"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Grade Applying For
              </label>
              <select
                name="grade"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none"
              >
                <option>Pre-School</option>
                <option>Grade 1</option>
                <option>Grade 2</option>
                <option>Grade 3</option>
                <option>Grade 4</option>
                <option>Grade 5</option>
                <option>Grade 6</option>
                <option>Grade 7</option>
                <option>Grade 8</option>
                <option>Grade 9</option>
                <option>Grade 10</option>
                <option>Grade 11</option>
                <option>Grade 12</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Previous School
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none"
                type="text"
                name="previous_school"
                maxLength={150}
                placeholder="Current/previous school"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Parent/Guardian Name
            </label>
            <input
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none"
              type="text"
              name="parent_name"
              required
              maxLength={100}
              placeholder="Parent or guardian name"
            />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Phone
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none"
                type="tel"
                name="phone"
                required
                maxLength={20}
                placeholder="+91 00000 00000"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Email
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none"
                type="email"
                name="email"
                maxLength={100}
                placeholder="parent@email.com"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Message
            </label>
            <textarea
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none"
              rows="4"
              name="message"
              maxLength={1000}
              placeholder="Tell us about the student"
            />
          </div>
          <FormStatus
            status={
              status ??
              (emailConfigured
                ? null
                : { type: 'error', message: FORM_UNAVAILABLE_MESSAGE })
            }
            fallbackSubject="Admission enquiry — Parma Academy"
          />
          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            {submitting ? 'Submitting…' : 'Submit Admission Form'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default AdmissionPage

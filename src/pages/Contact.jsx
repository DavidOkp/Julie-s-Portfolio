import { useState } from 'react'
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2, ExternalLink } from 'lucide-react'
import { socialLinks } from '../data/social.data'
import { SocialIcon } from '../components/SocialIcon'
import ScrollReveal from '../components/ScrollReveal'

const CONTACT_RECIPIENT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'visionarycatalyst@julieonuh.com'
const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT ||
  `https://formsubmit.co/ajax/${CONTACT_RECIPIENT_EMAIL}`

const INQUIRY_TYPES = [
  'Strategic Financial Consultation',
  'Executive Board Advisory',
  'Financial Restructuring & Audit',
  'Healthcare Management Consulting',
  'SME Growth & Women in Business Mentorship',
  'Media, Podcast & Speaking Inquiry',
  'General Inquiry',
]

const INITIAL_FORM = {
  name: '',
  email: '',
  inquiryType: INQUIRY_TYPES[0],
  message: '',
  website: '', // hidden spam honeypot
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [fieldErrors, setFieldErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('')
  const [submittedSummary, setSubmittedSummary] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }

    if (status === 'error') {
      setStatus('idle')
      setErrorMessage('')
    }
  }

  const validate = () => {
    const errors = {}
    const trimmedName = formData.name.trim()
    const trimmedEmail = formData.email.trim()
    const trimmedMessage = formData.message.trim()

    if (trimmedName.length < 2) {
      errors.name = 'Please enter your full name.'
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.'
    }
    if (trimmedMessage.length < 10) {
      errors.message = 'Please provide a brief description (at least 10 characters).'
    }

    return errors
  }

  const buildMailtoFallback = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${formData.inquiryType}${formData.name.trim() ? ` — ${formData.name.trim()}` : ''}`,
    )
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nInquiry Type: ${formData.inquiryType}\n\nMessage:\n${formData.message.trim()}`,
    )
    return `mailto:${CONTACT_RECIPIENT_EMAIL}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const errors = validate()
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    // Silently ignore automated bot submissions filling the hidden honeypot
    if (formData.website.trim() !== '') {
      setSubmittedSummary({
        name: formData.name.trim(),
        inquiryType: formData.inquiryType,
      })
      setStatus('success')
      setFormData(INITIAL_FORM)
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    const trimmedName = formData.name.trim()
    const trimmedEmail = formData.email.trim()
    const trimmedMessage = formData.message.trim()

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          inquiryType: formData.inquiryType,
          message: trimmedMessage,
          _subject: `New Portfolio Inquiry: ${formData.inquiryType} — ${trimmedName}`,
          _replyto: trimmedEmail,
          _template: 'table',
          _captcha: 'false',
          _honey: formData.website,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok || (data.success !== true && data.success !== 'true')) {
        throw new Error(
          data.message || 'Unable to deliver your message right now. Please try again.',
        )
      }

      setSubmittedSummary({
        name: trimmedName,
        inquiryType: formData.inquiryType,
      })
      setStatus('success')
      setFormData(INITIAL_FORM)
      setFieldErrors({})
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err?.message ||
          'We could not send your request right now. Please try again or use your email app below.',
      )
    }
  }

  const handleReset = () => {
    setStatus('idle')
    setSubmittedSummary(null)
    setErrorMessage('')
    setFieldErrors({})
  }

  return (
    <div className="py-12 pb-20 px-6 bg-[#F5EFE6] min-h-[calc(100vh-80px)] dark:bg-[#11100F]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="max-w-3xl mb-16">
          <h1 className="pt-8 text-4xl sm:text-6xl font-extrabold text-[#1A1412] tracking-tight mb-6 dark:text-[#F5F0E9]">
            Schedule a Strategic{' '}
            <span className="font-light italic text-[#8C6D58] sm:text-6xl dark:text-[#B18B70]">
              Consultation
            </span>
          </h1>
          <p className="text-[#5C4A3E] text-lg leading-relaxed dark:text-[#B8ADA1]">
            Reach out for executive board advisory, financial restructuring audits, healthcare
            management consulting, or mentorship opportunities.
          </p>
        </ScrollReveal>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-stretch">
          <ScrollReveal
            as="section"
            className="w-full lg:w-[460px] xl:w-[500px] shrink-0 p-8 sm:p-12 rounded-3xl bg-[#1A1412] text-[#FDFBF7] flex flex-col justify-between border border-[#382C27] shadow-xl motion-lift dark:bg-[#191715] dark:border-white/10"
          >
            <div className="mt-2">
              <span className="text-[12px] font-bold uppercase tracking-widest text-[#D9C7B0] block mb-2">
                DIRECT OFFICE AND CORPORATE INFO
              </span>
              <h2 className="text-2xl sm:text-3xl mb-4 pt-2">Juliana Onuh ⦁ FCCA</h2>

              <div className="flex flex-col mt-8 gap-8">
                <div className="flex flex-row gap-4 items-center">
                  <div className="inline-flex items-center gap-2 px-3.5 py-3.5 rounded-2xl bg-[#332922] text-[#D9C7B0]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[12px] font-bold uppercase tracking-widest text-[#D9C7B0] block mb-1">
                      EXECUTIVE OFFICE
                    </span>
                    <p className="text-[#F5EFE6] text-sm leading-relaxed">
                      Juliana Onuh Executive Advisory
                    </p>
                  </div>
                </div>

                <div className="flex flex-row gap-4 items-center">
                  <div className="inline-flex items-center gap-2 px-3.5 py-3.5 rounded-2xl bg-[#332922] text-[#D9C7B0]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[12px] font-bold uppercase tracking-widest text-[#D9C7B0] block mb-1">
                      PRIMARY PRACTICE
                    </span>
                    <p className="text-[#F5EFE6] text-sm leading-relaxed">
                      Deda Hospital Ltd, Abuja, Nigeria
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t-[#382C27] border-t my-8" />
              <div>
                <span className="text-[12px] font-bold uppercase tracking-widest text-[#D9C7B0] block mb-2">
                  ADVISORY FOCUS AREAS
                </span>
                <p className="text-[#D9C7B0] text-sm leading-relaxed">
                  Financial Architecture • Risk Governance • SME Growth Scaling • Healthcare
                  Executive Leadership
                </p>
              </div>

              <div className="border-t-[#382C27] border-t my-8" />
              <div>
                <span className="text-[12px] font-bold uppercase tracking-widest text-[#D9C7B0] block mb-3">
                  CONNECT ON SOCIAL MEDIA
                </span>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit Juliana on ${social.name}`}
                      title={social.name}
                      className="motion-lift flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C221E] border border-[#4A3B32] text-[#D9C7B0] transition-all hover:bg-[#8C6D58] hover:text-[#FDFBF7] hover:border-[#D9C7B0] hover:-translate-y-0.5"
                    >
                      <SocialIcon name={social.icon} className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal
            as="section"
            delay={90}
            className="flex-1 w-full p-7 sm:p-10 rounded-3xl bg-[#fcf6eb] text-black flex flex-col justify-center border border-[#382C27]/10 shadow-lg motion-lift dark:bg-[#191715] dark:text-[#F5F0E9] dark:border-white/10"
          >
            {status === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-start justify-center py-6 sm:py-10"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/15 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C6D58] dark:text-[#B18B70] mb-2">
                  Consultation Request Received
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1412] dark:text-[#F5F0E9] mb-3">
                  Thank you{submittedSummary?.name ? `, ${submittedSummary.name}` : ''}.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1] mb-6 max-w-lg">
                  Your{' '}
                  <strong className="text-[#1A1412] dark:text-[#F5F0E9]">
                    {submittedSummary?.inquiryType}
                  </strong>{' '}
                  inquiry has been submitted. You will receive a response via email shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A1412] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FDFBF7] transition-colors hover:bg-[#382C27] cursor-pointer dark:bg-[#B18B70] dark:text-[#11100F] dark:hover:bg-[#C09A7F]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                {/* Hidden spam honeypot field */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-[12px] font-bold uppercase tracking-widest text-[#634c3c] block mb-2 dark:text-[#B18B70]"
                    >
                      FULL NAME *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(fieldErrors.name)}
                      placeholder="e.g. Dr. Alex Morgan"
                      className={`w-full p-3.5 rounded-2xl border bg-white text-sm text-[#1A1412] focus:outline-none focus:ring-2 dark:bg-[#211E1B] dark:text-[#F5F0E9] dark:placeholder:text-[#8F8479] ${
                        fieldErrors.name
                          ? 'border-red-500 focus:ring-red-500/30'
                          : 'border-[#D9C7B0] focus:ring-[#8C6D58] dark:border-white/10 dark:focus:ring-[#B18B70]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-[12px] font-bold uppercase tracking-widest text-[#634c3c] block mb-2 dark:text-[#B18B70]"
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(fieldErrors.email)}
                      placeholder="e.g. alex@company.com"
                      className={`w-full p-3.5 rounded-2xl border bg-white text-sm text-[#1A1412] focus:outline-none focus:ring-2 dark:bg-[#211E1B] dark:text-[#F5F0E9] dark:placeholder:text-[#8F8479] ${
                        fieldErrors.email
                          ? 'border-red-500 focus:ring-red-500/30'
                          : 'border-[#D9C7B0] focus:ring-[#8C6D58] dark:border-white/10 dark:focus:ring-[#B18B70]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-inquiry-type"
                    className="text-[12px] font-bold uppercase tracking-widest text-[#634c3c] block mb-2 dark:text-[#B18B70]"
                  >
                    INQUIRY TYPE
                  </label>
                  <select
                    id="contact-inquiry-type"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="w-full p-3.5 rounded-2xl border border-[#D9C7B0] bg-white text-sm text-[#1A1412] focus:outline-none focus:ring-2 focus:ring-[#8C6D58] dark:border-white/10 dark:bg-[#211E1B] dark:text-[#F5F0E9] dark:focus:ring-[#B18B70]"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-[12px] font-bold uppercase tracking-widest text-[#634c3c] block mb-2 dark:text-[#B18B70]"
                  >
                    MESSAGE / BUSINESS CONTEXT *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.message)}
                    placeholder="Briefly describe your organization or the scope of consultation..."
                    className={`w-full p-4 text-sm rounded-2xl border bg-white text-[#1A1412] focus:outline-none focus:ring-2 dark:bg-[#211E1B] dark:text-[#F5F0E9] dark:placeholder:text-[#8F8479] ${
                      fieldErrors.message
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-[#D9C7B0] focus:ring-[#8C6D58] dark:border-white/10 dark:focus:ring-[#B18B70]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-red-300 bg-red-50 p-4 text-xs text-red-800 dark:border-red-500/30 dark:bg-red-950/30 dark:text-red-200"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <div className="space-y-2">
                        <p className="font-medium leading-relaxed">{errorMessage}</p>
                        <a
                          href={buildMailtoFallback()}
                          className="inline-flex items-center gap-1.5 font-bold underline underline-offset-2 hover:opacity-80"
                        >
                          <span>Open pre-filled message in your email app</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="motion-arrow w-full text-sm mt-2 px-6 py-4 rounded-2xl bg-[#1A1412] text-white font-bold hover:bg-[#634c3c] transition duration-300 flex justify-center items-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed dark:bg-[#B18B70] dark:text-[#11100F] dark:hover:bg-[#C09A7F]"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>SENDING CONSULTATION REQUEST...</span>
                      </>
                    ) : (
                      <>
                        <span>SUBMIT CONSULTATION REQUEST</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}

export default Contact

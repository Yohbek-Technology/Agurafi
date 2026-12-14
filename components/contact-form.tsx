"use client"

import { useState, type FormEvent } from "react"
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"

interface FormState {
  name: string
  company: string
  phone: string
  email: string
  subject: string
  message: string
  botcheck: string // Honeypot spam check
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

interface ContactFormProps {
  variant?: "dark" | "white" | "embedded"
}

export function ContactForm({ variant = "white" }: ContactFormProps) {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    company: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
    botcheck: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required."
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address."
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required."
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty."
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Please provide at least 10 characters in your message."
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Honeypot spam protection: if bot filled this hidden field, fail silently
    if (formData.botcheck) {
      return
    }

    if (!validate()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")
    setErrorMessage("")

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

    if (!accessKey) {
      setIsSubmitting(false)
      setSubmitStatus("error")
      setErrorMessage(
        "Web3Forms access key is not configured. Please add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to your environment (.env.local)."
      )
      return
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          company: formData.company.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          from_name: "AGURAFI Digital Marketing Website",
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmitStatus("success")
        setFormData({
          name: "",
          company: "",
          phone: "",
          email: "",
          subject: "",
          message: "",
          botcheck: "",
        })
        setErrors({})
      } else {
        setSubmitStatus("error")
        setErrorMessage(data.message || "Failed to send your message. Please try again or email us directly.")
      }
    } catch {
      setSubmitStatus("error")
      setErrorMessage("Network error occurred while connecting to the form service. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const isWhite = variant === "white"
  const isEmbedded = variant === "embedded"
  const labelClassName = isWhite ? "text-slate-800" : isEmbedded ? "text-muted" : "text-accent"

  return (
    <div
      className={`relative ${
        isEmbedded
          ? "text-foreground"
          : `rounded-3xl p-6 shadow-[0_24px_50px_rgba(0,0,0,0.45)] transition-all sm:p-9 ${
              isWhite
                ? "border border-white/60 bg-gradient-to-b from-[#ffffff] via-[#fbfcfd] to-[#f4f7f6] text-slate-900"
                : "border border-white/10 bg-card text-foreground backdrop-blur-md"
            }`
      }`}
    >
      {/* Success Notification */}
      {submitStatus === "success" && (
        <div className="mb-8 flex items-start gap-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-emerald-800">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
          <div>
            <h4 className="font-heading text-base font-bold text-emerald-950">
              Message Sent Successfully!
            </h4>
            <p className="mt-1 text-sm text-emerald-800/90 leading-relaxed">
              Thank you for reaching out. We have received your inquiry and our team will get back to you within 24
              hours.
            </p>
          </div>
        </div>
      )}

      {/* Error Notification */}
      {submitStatus === "error" && (
        <div className="mb-8 flex items-start gap-3.5 rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-red-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" />
          <div>
            <h4 className="font-heading text-base font-bold text-red-950">
              Unable to Send Message
            </h4>
            <p className="mt-1 text-sm text-red-800/90 leading-relaxed">
              {errorMessage}
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
        {/* Web3Forms Honeypot Spam Protection */}
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          style={{ display: "none" }}
          checked={!!formData.botcheck}
          onChange={(e) => setFormData((prev) => ({ ...prev, botcheck: e.target.checked ? "spam" : "" }))}
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Full Name Field */}
        <div>
          <label
            htmlFor="fullName"
            className={`mb-1.5 block text-xs font-bold uppercase tracking-wider ${labelClassName}`}
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={formData.name}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, name: e.target.value }))
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
            }}
            placeholder="e.g. Abebe Bikila"
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border px-3.5 py-2 text-sm transition-colors focus:outline-none focus:ring-2 ${
              isWhite
                ? "border-slate-300 bg-slate-50/90 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-600 focus:ring-amber-500/20"
                : "border-white/10 bg-black/25 text-foreground placeholder:text-muted/60 focus:border-primary/50 focus:ring-primary/20"
            } ${errors.name ? "border-red-500 focus:ring-red-400" : ""}`}
          />
          {errors.name && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className={`mb-1.5 block text-xs font-bold uppercase tracking-wider ${labelClassName}`}
          >
            Company
          </label>
          <input
            id="companyName"
            type="text"
            autoComplete="organization"
            value={formData.company}
            onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
            placeholder="Your company"
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border px-3.5 py-2 text-sm transition-colors focus:outline-none focus:ring-2 ${
              isWhite
                ? "border-slate-300 bg-slate-50/90 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-600 focus:ring-amber-500/20"
                : "border-white/10 bg-black/25 text-foreground placeholder:text-muted/60 focus:border-primary/50 focus:ring-primary/20"
            }`}
          />
        </div>

        <div>
          <label
            htmlFor="phoneNumber"
            className={`mb-1.5 block text-xs font-bold uppercase tracking-wider ${labelClassName}`}
          >
            Phone Number
          </label>
          <input
            id="phoneNumber"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
            placeholder="Your phone number"
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border px-3.5 py-2 text-sm transition-colors focus:outline-none focus:ring-2 ${
              isWhite
                ? "border-slate-300 bg-slate-50/90 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-600 focus:ring-amber-500/20"
                : "border-white/10 bg-black/25 text-foreground placeholder:text-muted/60 focus:border-primary/50 focus:ring-primary/20"
            }`}
          />
        </div>

        <div>
          <label
            htmlFor="emailAddress"
            className={`mb-1.5 block text-xs font-bold uppercase tracking-wider ${labelClassName}`}
          >
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="emailAddress"
            type="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, email: e.target.value }))
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
            }}
            placeholder="e.g. name@company.com"
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border px-3.5 py-2 text-sm transition-colors focus:outline-none focus:ring-2 ${
              isWhite
                ? "border-slate-300 bg-slate-50/90 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-600 focus:ring-amber-500/20"
                : "border-white/10 bg-black/25 text-foreground placeholder:text-muted/60 focus:border-primary/50 focus:ring-primary/20"
            } ${errors.email ? "border-red-500 focus:ring-red-400" : ""}`}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.email}</p>}
        </div>

        {/* Subject Field */}
        <div className="sm:col-span-2">
          <label
            htmlFor="subject"
            className={`mb-1.5 block text-xs font-bold uppercase tracking-wider ${labelClassName}`}
          >
            Subject <span className="text-red-500">*</span>
          </label>
          <input
            id="subject"
            type="text"
            required
            value={formData.subject}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, subject: e.target.value }))
              if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }))
            }}
            placeholder="e.g. Growth Marketing & Paid Ads Inquiry"
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border px-3.5 py-2 text-sm transition-colors focus:outline-none focus:ring-2 ${
              isWhite
                ? "border-slate-300 bg-slate-50/90 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-600 focus:ring-amber-500/20"
                : "border-white/10 bg-black/25 text-foreground placeholder:text-muted/60 focus:border-primary/50 focus:ring-primary/20"
            } ${errors.subject ? "border-red-500 focus:ring-red-400" : ""}`}
          />
          {errors.subject && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.subject}</p>}
        </div>

        {/* Message Field */}
        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className={`mb-1.5 block text-xs font-bold uppercase tracking-wider ${labelClassName}`}
          >
            Your Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            required
            rows={3}
            value={formData.message}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, message: e.target.value }))
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
            }}
            placeholder="Tell us about your brand, current challenges, and what you aim to achieve..."
            disabled={isSubmitting}
            className={`min-h-24 w-full resize-y rounded-lg border px-3.5 py-2 text-sm transition-colors focus:outline-none focus:ring-2 ${
              isWhite
                ? "border-slate-300 bg-slate-50/90 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-600 focus:ring-amber-500/20"
                : "border-white/10 bg-black/25 text-foreground placeholder:text-muted/60 focus:border-primary/50 focus:ring-primary/20"
            } ${errors.message ? "border-red-500 focus:ring-red-400" : ""}`}
          />
          {errors.message && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.message}</p>}
        </div>

        {/* Submit Button */}
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-primary to-[#c68c12] px-8 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(228,172,35,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(228,172,35,0.5)] disabled:cursor-not-allowed disabled:opacity-60 active:scale-95"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-5 animate-spin" />
                Sending Message...
              </>
            ) : (
              <>
                Send Message
                <Send className="size-4.5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

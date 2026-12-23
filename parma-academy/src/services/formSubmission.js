/**
 * EmailJS only works when all three values are set in the deployment
 * environment (see parma-academy/.env.example). If any is missing/blank,
 * forms must say so honestly instead of pretending a submission went through.
 */
export function isEmailJsConfigured(templateId) {
  return Boolean(
    import.meta.env.VITE_EMAIL_SERVICE_ID?.trim() &&
      templateId?.trim() &&
      import.meta.env.VITE_EMAIL_PUBLIC_KEY?.trim(),
  )
}

export const FORM_UNAVAILABLE_MESSAGE =
  'Online submission is temporarily unavailable, so your form has not been sent. Please contact the school directly using one of the options below — your details above will stay filled in.'

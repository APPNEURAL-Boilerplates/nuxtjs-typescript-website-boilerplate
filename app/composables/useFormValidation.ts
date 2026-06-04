import { isEmail, isRequired } from '~/utils/validators'

export function useFormValidation() {
  function validateLead(form: { email?: string, name?: string }) {
    const errors: Record<string, string> = {}
    if (!isRequired(form.name)) errors.name = 'Name is required'
    if (!form.email || !isEmail(form.email)) errors.email = 'Valid email is required'
    return errors
  }

  return { validateLead }
}

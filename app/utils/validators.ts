export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
export const isRequired = (value?: string) => Boolean(value && value.trim().length > 0)

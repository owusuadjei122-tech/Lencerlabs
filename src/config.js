// Edit these (or set them in .env, see .env.example)
export const SUPPORT_EMAIL = import.meta.env.VITE_SUPPORT_EMAIL || 'hello@lencerlabs.com'
export const LENCERLY_URL = import.meta.env.VITE_LENCERLY_URL || 'https://lencerly.vercel.app/'
export const COMPANY = {
  name: 'Lencer Labs',
  // TODO: add your registered company details before launch
  registration: '[Company registration number]',
  address: '[Registered address], Ghana',
}

// Social links shown in the hero and footer. TODO: replace with your real profiles.
export const SOCIALS = {
  x: 'https://x.com/lencerlabs',
  instagram: 'https://instagram.com/lencerlabs',
  linkedin: 'https://linkedin.com/company/lencerlabs',
}

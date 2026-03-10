export interface ContactFormData {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  serviceSlug?: string
}

export const ContactService = {
  async submit(data: ContactFormData): Promise<{ success: true }> {
    await new Promise((r) => setTimeout(r, 800))
    return { success: true }
  },
}

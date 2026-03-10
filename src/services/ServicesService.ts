import { MOCK_SERVICES } from '@/mocks/data/services'
import type { Service } from '@/types/service'

export const ServicesService = {
  getAll(): Service[] {
    return MOCK_SERVICES
  },

  getBySlug(slug: string): Service | undefined {
    return MOCK_SERVICES.find((s) => s.slug === slug)
  },

  getRelated(slugs: string[]): Service[] {
    return MOCK_SERVICES.filter((s) => slugs.includes(s.slug))
  },
}

export type ServiceCategory =
  | "consulting"
  | "development"
  | "mentoring"
  | "automation"
  | "web";
export type CtaType = "checkout" | "whatsapp";

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  price: number;
  currency: "COP";
  duration: string;
  features: string[];
  ctaType: CtaType;
  isPopular?: boolean;
  category: ServiceCategory;
  relatedSlugs?: string[];
}

export interface ServiceListResponse {
  data: Omit<Service, "longDescription" | "features" | "relatedSlugs">[];
  total: number;
}

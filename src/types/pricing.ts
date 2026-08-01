export interface PricingFeature {
  text: string
  included: boolean
}

export interface PricingPlan {
  id: string
  name: string
  price: string
  period: string
  description: string
  highlighted?: boolean
  cta: string
  features: PricingFeature[]
}

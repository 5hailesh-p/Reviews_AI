

export type  PlanType =  {
    id?: number,
    name: string,
    slug: string,
    description: string,
    price: string,
    currency: string,
    billing_period: string,
    monthly_generation_limit: number, 
    features: string[],
    is_popular: boolean,
}

export type BusinessType = {
     name : string,
     slug : string,
     category?: string,
     description?: string,
     logo?: string,
     google_review_url?: string,
}
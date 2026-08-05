export type ProductCategory = "all-plants" | "indoor" | "outdoor"| "tissue-culture" 
  | "seasonal" 
  | "hanging";

export interface Product {
  id: number;
  name: string;
  scientificName: string;
  category: ProductCategory;
  slug: string;
  image: string;
  additionalImages?: string[];
  description: string;
  sunlight: string;
  watering: string;
  soil?: string;
  climate?: string;
  humidity?: string;
  fertilizer?: string;
  maintenance: string;
  applications: string[];
  isExclusivePartner?: boolean;
  partnerName?: string;
}
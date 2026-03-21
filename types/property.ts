export interface ApiResponse {
  success: boolean
  count: number
  properties: Property[]
}

export interface Property {
  _id: string
  title: string
  description: string
  location: string
  bedrooms: number
  bathrooms: number
  maxGuests: number
  squareFeet: number
  price: number
  features: string[]
  images: PropertyImage[]
  owner: Owner
  status: "pending" | "approved" | "rejected" | "available"
  coordinates: Coordinates
  createdAt: string
  updatedAt: string
  __v: number
}

export interface PropertyImage {
  _id: string
  url: string
  publicId: string
}

export interface Owner {
  _id: string
  avatar: string
  businessName: string
  displayName: string
}

export interface Coordinates {
  type: string
  coordinates: number[]
}
/**
 * Delivery types
 */
export interface DeliveryResponseDto {
    id: number;
    fullName: string;
    phoneNumber: string;
    email?: string;
    vehicleType?: string;
    vehicleNumber?: string;
    isAvailable: boolean;
    isActive: boolean;
    rating: number;
    totalDeliveries: number;
    currentLatitude?: number;
    currentLongitude?: number;
    notes?: string;
    createdAt: string;
}

export interface DeliveryFilterRequestDto {
    searchTerm?: string;
    isAvailable?: boolean;
    isActive?: boolean;
    vehicleType?: string;
    minRating?: number;
    sortBy?: string;
    pageNumber?: number;
    pageSize?: number;
}

export interface DeliveryCreateRequestDto {
    fullName: string;
    phoneNumber: string;
    email?: string;
    vehicleType?: string;
    vehicleNumber?: string;
    notes?: string;
}

export interface DeliveryUpdateRequestDto {
    fullName: string;
    phoneNumber: string;
    email?: string;
    vehicleType?: string;
    vehicleNumber?: string;
    isAvailable: boolean;
    isActive: boolean;
    notes?: string;
}

export interface UpdateLocationRequestDto {
    latitude: number;
    longitude: number;
}
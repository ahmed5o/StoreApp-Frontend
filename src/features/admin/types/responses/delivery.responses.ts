export interface DeliveryResponseDto {
    id: number; fullName: string; phoneNumber: string; email?: string; vehicleType?: string;
    vehicleNumber?: string; isAvailable: boolean; isActive: boolean; rating: number;
    totalDeliveries: number; currentLatitude?: number; currentLongitude?: number; notes?: string; createdAt: string;
}

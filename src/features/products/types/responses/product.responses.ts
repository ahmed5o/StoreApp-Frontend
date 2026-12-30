export interface ProductImageResponseDto {
    id: number; imageUrl: string; altText?: string; isPrimary: boolean; displayOrder: number;
}
export interface ProductResponseDto {
    id: number; name: string; description?: string; sku: string; price: number;
    discountPrice?: number; stockQuantity: number; isActive: boolean;
    categoryName: string; categoryId: number; images: ProductImageResponseDto[]; createdAt: string;
}

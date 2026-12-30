export interface ProductImageDto { imageUrl: string; altText?: string; isPrimary: boolean; displayOrder: number; }
export interface ProductFilterRequestDto {
    searchTerm?: string; categoryId?: number; minPrice?: number; maxPrice?: number;
    inStock?: boolean; sortBy?: string; pageNumber?: number; pageSize?: number;
}
export interface ProductCreateRequestDto {
    name: string; description?: string; sku: string; price: number; discountPrice?: number;
    stockQuantity: number; categoryId: number; images?: ProductImageDto[];
}
export interface ProductUpdateRequestDto {
    name: string; description?: string; price: number; discountPrice?: number;
    stockQuantity: number; categoryId: number; isActive: boolean;
}

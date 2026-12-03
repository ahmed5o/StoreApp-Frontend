/**
 * Category types
 */
export interface CategoryResponseDto {
    id: number;
    name: string;
    description?: string;
    imageUrl?: string;
    parentCategoryId?: number;
    parentCategoryName?: string;
    productCount: number;
    subCategories: CategoryResponseDto[];
    createdAt: string;
}

export interface CategoryCreateRequestDto {
    name: string;
    description?: string;
    imageUrl?: string;
    parentCategoryId?: number;
}

export interface CategoryUpdateRequestDto {
    name: string;
    description?: string;
    imageUrl?: string;
    parentCategoryId?: number;
}
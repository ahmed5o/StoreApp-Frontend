export interface CategoryResponseDto {
    id: number; name: string; description?: string; imageUrl?: string;
    parentCategoryId?: number; parentCategoryName?: string; productCount: number;
    subCategories: CategoryResponseDto[]; createdAt: string;
}

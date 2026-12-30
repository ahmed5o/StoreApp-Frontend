export interface CartItemResponseDto {
    id: number; productId: number; productName: string; productImageUrl?: string;
    unitPrice: number; quantity: number; totalPrice: number; availableStock: number;
}
export interface CartResponseDto {
    id: number; items: CartItemResponseDto[]; subTotal: number; totalItems: number; createdAt: string;
}

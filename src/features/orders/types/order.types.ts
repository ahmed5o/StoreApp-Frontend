/**
 * Order types
 */
export enum OrderStatus {
    Pending = 'Pending',
    Confirmed = 'Confirmed',
    Processing = 'Processing',
    Shipped = 'Shipped',
    Delivered = 'Delivered',
    Cancelled = 'Cancelled',
    Refunded = 'Refunded',
}

export interface OrderItemResponseDto {
    id: number;
    productId: number;
    productName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

export interface OrderResponseDto {
    id: number;
    orderNumber: string;
    status: string;
    subTotal: number;
    shippingCost: number;
    taxAmount: number;
    totalAmount: number;
    shippingAddress: string;
    notes?: string;
    createdAt: string;
    shippedAt?: string;
    deliveredAt?: string;
    customerName: string;
    customerEmail: string;
    items: OrderItemResponseDto[];
}

export interface CreateOrderRequestDto {
    shippingAddress: string;
    notes?: string;
    paymentMethod: string;
}

export interface UpdateOrderStatusRequestDto {
    status: string;
}
export interface CreateOrderRequestDto { shippingAddress: string; notes?: string; paymentMethod: string; }
export interface UpdateOrderStatusRequestDto { status: string; }

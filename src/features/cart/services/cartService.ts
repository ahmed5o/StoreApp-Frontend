import { apiClient, apiFetch } from "@/api/apiClient";
import { API_ENDPOINTS } from "@/api/api-endpoints";
import { CartResponseDto, AddToCartRequestDto, UpdateCartItemRequestDto } from "../types";



export async function getCart(token?: string): Promise<CartResponseDto> {
  return apiFetch<CartResponseDto>(apiClient, "get", API_ENDPOINTS.CART.GET_CART, undefined, token);
}

export async function addToCart(item: AddToCartRequestDto, token?: string): Promise<CartResponseDto> {
  return apiFetch<CartResponseDto>(apiClient, "post", API_ENDPOINTS.CART.ADD_ITEM, item, token);
}

export async function updateCartItem(item: UpdateCartItemRequestDto, token?: string): Promise<CartResponseDto> {
  return apiFetch<CartResponseDto>(apiClient, "put", API_ENDPOINTS.CART.UPDATE_ITEM, item, token);
}

export async function removeCartItem(cartItemId: number, token?: string): Promise<CartResponseDto> {
  return apiFetch<CartResponseDto>(apiClient, "delete", API_ENDPOINTS.CART.REMOVE_ITEM(cartItemId), undefined, token);
}

export async function clearCart(token?: string): Promise<void> {
  return apiFetch<void>(apiClient, "delete", API_ENDPOINTS.CART.CLEAR_CART, undefined, token);
}

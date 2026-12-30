import { apiClient, apiFetch } from "@/api/apiClient";
import { API_ENDPOINTS } from "@/api/api-endpoints";
import {
  CategoryResponseDto,
  CategoryCreateRequestDto,
  CategoryUpdateRequestDto,
} from "../types";



export async function getCategories(): Promise<CategoryResponseDto[]> {
  return apiFetch<CategoryResponseDto[]>(apiClient, "get", API_ENDPOINTS.CATEGORIES.LIST);
}

export async function getRootCategories(): Promise<CategoryResponseDto[]> {
  return apiFetch<CategoryResponseDto[]>(apiClient, "get", API_ENDPOINTS.CATEGORIES.ROOTS);
}

export async function getCategoryById(id: number): Promise<CategoryResponseDto> {
  
  return apiFetch<CategoryResponseDto>(apiClient, "get", API_ENDPOINTS.CATEGORIES.DETAIL(id));
}

export async function createCategory(
  request: CategoryCreateRequestDto,
  token?: string
): Promise<CategoryResponseDto> {
  return apiFetch<CategoryResponseDto>(
    apiClient,
    "post",
    API_ENDPOINTS.CATEGORIES.CREATE,
    request,
    token
  );
}

export async function updateCategory(
  id: number,
  request: CategoryUpdateRequestDto,
  token?: string
): Promise<CategoryResponseDto> {
  return apiFetch<CategoryResponseDto>(
    apiClient,
    "put",
    API_ENDPOINTS.CATEGORIES.UPDATE(id),
    request,
    token
  );
}

export async function deleteCategory(
  id: number,
  token?: string
): Promise<void> {
  return apiFetch<void>(
    apiClient,
    "delete",
    API_ENDPOINTS.CATEGORIES.DELETE(id),
    undefined,
    token
  );
}

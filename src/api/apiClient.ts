import axios, { AxiosError } from 'axios';
import type { AxiosInstance, AxiosRequestConfig } from 'axios';

declare global {
    interface ImportMetaEnv {
        VITE_API_BASE_URL?: string;
        DEV?: boolean;
    }
    interface ImportMeta {
        env: ImportMetaEnv;
    }
}

export function createApiClient(): AxiosInstance {
    return axios.create({
        baseURL:
            import.meta.env.VITE_API_BASE_URL ||
            (import.meta.env.DEV ? '' : 'https://ahmedweb.runasp.net'),
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,
        timeout: 30000,
    });
}

export const apiClient: AxiosInstance = createApiClient();

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
}

export function extractErrorMessage(data: unknown, fallback: string): string {
    if (!isRecord(data)) return fallback;

    const errors = data.errors;
    if (Array.isArray(errors) && errors.length > 0) {
        return errors
            .map((error) => (error === null || error === undefined ? '' : String(error)))
            .join('. ');
    }

    if (isRecord(errors)) {
        const messages = Object.values(errors).flatMap((fieldErrors) => {
            const values = Array.isArray(fieldErrors) ? fieldErrors : [fieldErrors];
            return values.filter((message): message is string => typeof message === 'string');
        });
        if (messages.length > 0) return messages.join('. ');
    }

    if (typeof data.message === 'string' && data.message.trim()) return data.message;
    if (typeof data.title === 'string' && data.title.trim()) return data.title;
    return fallback;
}

export async function apiFetch<T>(
    client: AxiosInstance,
    method: 'get' | 'post' | 'put' | 'patch' | 'delete',
    endpoint: string,
    data?: unknown,
    token?: string,
): Promise<T> {
    const config: AxiosRequestConfig = {
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    };

    let requestPromise: Promise<{ data: unknown }>;

    switch (method) {
        case 'get':
            requestPromise = client.get(endpoint, config);
            break;
        case 'post':
            requestPromise = client.post(endpoint, data, config);
            break;
        case 'put':
            requestPromise = client.put(endpoint, data, config);
            break;
        case 'patch':
            requestPromise = client.patch(endpoint, data, config);
            break;
        case 'delete':
            requestPromise = client.delete(endpoint, config);
            break;
    }

    try {
        const response = await requestPromise;
        const responseData = response.data;

        if (isRecord(responseData) && 'success' in responseData) {
            if (!responseData.success) {
                throw new Error(extractErrorMessage(responseData, 'API request failed'));
            }
            if ('data' in responseData) return responseData.data as T;
        }

        return responseData as T;
    } catch (error) {
        if (error instanceof AxiosError) {
            const status = error.response?.status;
            const fallback = status
                ? `Request failed with status ${status}.`
                : 'Network error. Please try again.';
            throw new Error(extractErrorMessage(error.response?.data, fallback));
        }
        throw error;
    }
}

export const api = {
    get: <T>(client: AxiosInstance, endpoint: string, data?: unknown, token?: string) =>
        apiFetch<T>(client, 'get', endpoint, data, token),
    post: <T>(client: AxiosInstance, endpoint: string, data?: unknown, token?: string) =>
        apiFetch<T>(client, 'post', endpoint, data, token),
    put: <T>(client: AxiosInstance, endpoint: string, data?: unknown, token?: string) =>
        apiFetch<T>(client, 'put', endpoint, data, token),
    patch: <T>(client: AxiosInstance, endpoint: string, data?: unknown, token?: string) =>
        apiFetch<T>(client, 'patch', endpoint, data, token),
    delete: <T>(client: AxiosInstance, endpoint: string, token?: string) =>
        apiFetch<T>(client, 'delete', endpoint, undefined, token),
};

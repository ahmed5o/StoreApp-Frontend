/**
 * User types
 */
export interface UserProfileResponseDto {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    profileImageUrl?: string;
    roles: string[];
    createdAt: string;
}

export interface UpdateProfileRequestDto {
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    profileImageUrl?: string;
}
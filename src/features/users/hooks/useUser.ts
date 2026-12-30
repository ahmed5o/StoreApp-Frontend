import { getErrorMessage } from '@/shared/lib/errors';
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/features/auth";
import {
  getMyProfile,
  updateMyProfile,
  getAllUsers,
  deleteUser,
  assignRole,
} from "../services/userService";
import { UserProfileResponseDto, UpdateProfileRequestDto } from "../types";
export function useUserProfile() {
  const { token } = useAuth();
  const [profile, setProfile] = useState<UserProfileResponseDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const fetchProfile = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const result = await getMyProfile(token);
      setProfile(result);
    } catch (e: unknown) {
      setError(getErrorMessage(e, "Failed to load profile"));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  async function saveProfile(data: UpdateProfileRequestDto) {
    if (!token) return;
    setSaving(true);
    setSaveError(null);
    setSaveSuccess(false);
    try {
      const result = await updateMyProfile(data, token);
      setProfile(result);
      setSaveSuccess(true);
    } catch (e: unknown) {
      setSaveError(getErrorMessage(e, "Failed to save profile"));
    } finally {
      setSaving(false);
    }
  }

  return {
    profile,
    loading,
    error,
    saving,
    saveError,
    saveSuccess,
    saveProfile,
    refetch: fetchProfile,
  };
}

export function useUsers() {
  const { token } = useAuth();
  const [users, setUsers] = useState<UserProfileResponseDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const result = await getAllUsers(token);
      setUsers(result);
    } catch (e: unknown) {
      setError(getErrorMessage(e, "Failed to load users"));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  async function deleteUserById(id: string) {
    if (!token) return;
    setError(null);
    try {
      await deleteUser(id, token);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (e: unknown) {
      setError(getErrorMessage(e, "Failed to delete user"));
      throw e;
    }
  }

  async function assignRoleToUser(id: string, role: string) {
    if (!token) return;
    setError(null);
    try {
      await assignRole(id, role, token);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === id ? { ...u, roles: [...new Set([...u.roles, role])] } : u
        )
      );
    } catch (e: unknown) {
      setError(getErrorMessage(e, "Failed to assign role"));
      throw e;
    }
  }

  return {
    users,
    loading,
    error,
    deleteUser: deleteUserById,
    assignRole: assignRoleToUser,
    refetch: fetchUsers,
  };
}


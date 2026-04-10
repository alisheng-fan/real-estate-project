import { computed } from 'vue';
import { useTokenStore } from '@/store/myToken';

export const usePermission = () => {
  const store = useTokenStore();

  const permissions = computed(() => store.currentUser?.permissions || []);
  const roles = computed(() => store.currentUser?.roles || []);

  const hasPerm = (code?: string | null): boolean => {
    if (!code) return true;
    return permissions.value.includes(code);
  };

  const hasAnyPerm = (codes: string[]): boolean => {
    if (!codes || codes.length === 0) return true;
    return codes.some((c) => permissions.value.includes(c));
  };

  const hasRole = (role?: string | null): boolean => {
    if (!role) return true;
    return roles.value.includes(role);
  };

  const hasAnyRole = (rs: string[]): boolean => {
    if (!rs || rs.length === 0) return true;
    return rs.some((r) => roles.value.includes(r));
  };

  return {
    permissions,
    roles,
    hasPerm,
    hasAnyPerm,
    hasRole,
    hasAnyRole,
  };
};


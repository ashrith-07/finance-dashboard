import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

/**
 * @typedef {'Viewer'|'Admin'} UserRole
 *
 * Role capabilities:
 *   Viewer - Read-only. Can view all transactions and apply filters.
 *   Admin  - Full access. Can add, edit, and delete transactions.
 */

/**
 * @typedef {Object} AuthState
 * @property {UserRole}   userRole     - Current active role
 * @property {() => void} toggleRole   - Switch between Viewer and Admin
 * @property {(role: UserRole) => void} setRole - Explicitly set a role
 * @property {() => boolean} isAdmin   - Convenience getter: true when role is Admin
 */

/** @type {import('zustand').StoreApi<AuthState>} */
export const useAuthStore = create(
  devtools(
    persist(
      (set, get) => ({
        // ── State ───────────────────────────────────────────────────────────
        userRole: 'Viewer', // defaults to least-privileged role

        // ── Actions ─────────────────────────────────────────────────────────

        /**
         * Toggle between Viewer and Admin.
         * In a real app this would be driven by auth token claims,
         * not a client-side toggle.
         */
        toggleRole: () =>
          set(
            (state) => ({
              userRole: state.userRole === 'Viewer' ? 'Admin' : 'Viewer',
            }),
            false,
            'auth/toggleRole',
          ),

        /**
         * Explicitly set role (useful for testing or impersonation flows).
         * @param {UserRole} role
         */
        setRole: (role) =>
          set({ userRole: role }, false, 'auth/setRole'),

        /**
         * Derived convenience getter — avoids inline role comparisons in components.
         * @returns {boolean}
         */
        isAdmin: () => get().userRole === 'Admin',
      }),
      {
        name: 'finance-dashboard-auth', // localStorage key
        partialize: (state) => ({ userRole: state.userRole }), // only persist role
      },
    ),
    { name: 'AuthStore' },
  ),
);

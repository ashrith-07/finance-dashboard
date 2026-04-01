import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export const useAuthStore = create(
  devtools(
    persist(
      (set, get) => ({
        userRole: 'Viewer',

        toggleRole: () =>
          set(
            (state) => ({
              userRole: state.userRole === 'Viewer' ? 'Admin' : 'Viewer',
            }),
            false,
            'auth/toggleRole',
          ),

        setRole: (role) =>
          set({ userRole: role }, false, 'auth/setRole'),

        isAdmin: () => get().userRole === 'Admin',
      }),
      {
        name: 'finance-dashboard-auth',
        partialize: (state) => ({ userRole: state.userRole }),
      },
    ),
    { name: 'AuthStore' },
  ),
);

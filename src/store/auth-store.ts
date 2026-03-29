import { create } from "zustand";

type AuthUser = {
  id: string;
  email: string;
};

type AuthStore = {
  isBootstrapped: boolean;
  isAuthenticated: boolean;
  user: AuthUser | null;
  bootstrap: (user: AuthUser | null) => void;
  setAuthenticatedUser: (user: AuthUser | null) => void;
  signOutLocally: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  isBootstrapped: false,
  isAuthenticated: false,
  user: null,
  bootstrap: (user) =>
    set({
      isBootstrapped: true,
      isAuthenticated: Boolean(user),
      user,
    }),
  setAuthenticatedUser: (user) =>
    set({
      isBootstrapped: true,
      isAuthenticated: Boolean(user),
      user,
    }),
  signOutLocally: () =>
    set({
      isBootstrapped: true,
      isAuthenticated: false,
      user: null,
    }),
}));

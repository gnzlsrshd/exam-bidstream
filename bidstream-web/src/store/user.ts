import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { AuthLoginForm, User } from "../types/User";
import { axiosInstance } from "../utils/axiosInstance";
import { ApiError } from "../types/types";
import { AxiosError } from "axios";

interface AuthState {
  token?: string;
  user?: User;
  loginError?: ApiError[];
}

interface AuthActions {
  login: (loginForm: AuthLoginForm) => Promise<void>;
  logout: () => void;
  meGet: () => Promise<void>;
  meUpdate: (data: Partial<User>) => Promise<void>;
}

export const useAuth = create<AuthState & AuthActions>()(
  devtools(
    persist(
      (set) => ({
        login: async ({ email, password }) => {
          set({ loginError: undefined });
          try {
            const { data } = await axiosInstance<{ user: User; token: string }>(
              {
                method: "POST",
                url: "/auth/login",
                data: { email, password },
              }
            );
            axiosInstance.defaults.headers.Authorization = `Bearer ${data.token}`;
            set({ token: data.token, user: data.user });
          } catch (err) {
            set({
              loginError: (err as AxiosError).response?.data as ApiError[],
            });
            throw err;
          }
        },
        logout: () => set({ user: undefined, token: undefined }),
        meUpdate: async (user) => {
          const { data } = await axiosInstance<User>({
            url: "/api/user/me",
            method: "PUT",
            data: user,
          });
          set({ user: data });
        },
        meGet: async () => {
          const { data } = await axiosInstance<User>("/api/user/me");
          set({ user: data });
        },
      }),
      {
        name: "bidstream-auth",
        partialize: (state) => {
          if (state.token) {
            axiosInstance.defaults.headers.Authorization = `Bearer ${state.token}`;
          }
          return state;
        },
      }
    )
  )
);

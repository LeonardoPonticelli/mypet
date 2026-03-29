import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/api/auth-service";
import { supabase } from "@/services/supabase/client";
import { useAuthStore } from "@/store/auth-store";

export const useAuthBootstrap = () => {
  const bootstrap = useAuthStore((state) => state.bootstrap);
  const setAuthenticatedUser = useAuthStore((state) => state.setAuthenticatedUser);
  const signOutLocally = useAuthStore((state) => state.signOutLocally);

  useEffect(() => {
    authService
      .getSession()
      .then((session) => {
        bootstrap(
          session?.user
            ? {
                id: session.user.id,
                email: session.user.email ?? "",
              }
            : null,
        );
      })
      .catch(() => bootstrap(null));

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        signOutLocally();
        return;
      }

      setAuthenticatedUser({
        id: session.user.id,
        email: session.user.email ?? "",
      });
    });

    return () => subscription.unsubscribe();
  }, [bootstrap, setAuthenticatedUser, signOutLocally]);
};

export const useSignIn = () =>
  useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authService.signIn(email, password),
  });

export const useSignUp = () =>
  useMutation({
    mutationFn: ({ email, password, name }: { email: string; password: string; name: string }) =>
      authService.signUp(email, password, name),
  });

export const useResetPassword = () =>
  useMutation({
    mutationFn: ({ email }: { email: string }) => authService.resetPassword(email),
  });

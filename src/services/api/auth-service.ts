import { supabase } from "@/services/supabase/client";

const normalizeAuthError = (error: unknown) => {
  if (error instanceof Error && /network request failed/i.test(error.message)) {
    throw new Error(
      "Nao foi possivel conectar ao Supabase. Verifique a internet do celular e reinicie o Expo com cache limpo."
    );
  }

  throw error;
};

export const authService = {
  getSession: async () => {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },
  signIn: async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data;
    } catch (error) {
      normalizeAuthError(error);
    }
  },
  signUp: async (email: string, password: string, name: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      });
      if (error) throw error;
      return data;
    } catch (error) {
      normalizeAuthError(error);
    }
  },
  resetPassword: async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw error;
    } catch (error) {
      normalizeAuthError(error);
    }
  },
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },
};

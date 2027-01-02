import { getSupabaseClient } from '../lib/supabase';

// Inscription par e-mail et mot de passe
export const inscrireAvecEmail = async (email: string, password: string, pseudo?: string) => {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: pseudo?.trim() ? { data: { pseudo: pseudo.trim() } } : undefined,
  });
  return { data, error };
};

// Connexion par e-mail et mot de passe
export const connecterAvecEmail = async (email: string, password: string) => {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  return { data, error };
};

// Déconnexion
export const deconnecter = async () => {
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.signOut();
  return { error };
};

// Demande de réinitialisation de mot de passe (Étape 3)
export const demanderReinitialisationMotDePasse = async (email: string) => {
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: 'haiko://reset-password',
  });
  return { error };
};

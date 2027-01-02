import { getSupabaseClient } from '@/lib/supabase';

export type Branch = { id: string; name: string };
export type Progress = {
  completed_challenges: number;
  total_challenges: number;
  progress_percent: number;
  status: 'À commencer' | 'En cours' | 'Terminée';
  next_challenge_id: string | null;
};

export type Notion = {
  id: string;
  branch_id: string;
  name: string;
  progress: Progress;
};
export type Lesson = {
  id: string;
  notion_id: string;
  position: number;
  difficulty: string;
  title: string;
  reminder: string;
  guidance: string;
  progress: Progress;
};
export type ChallengeSummary = {
  id: string;
  lesson_id: string;
  position: number;
  kind: string;
  completed: boolean;
};

export type Catalogue = {
  branches: Branch[] | null;
  notions: Notion[] | null;
  lessons: Lesson[] | null;
  challenges: ChallengeSummary[] | null;
};

export async function fetchCatalogue(): Promise<Catalogue> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.rpc('haiko_catalogue');
  if (error) throw error;
  if (!data) throw new Error('Catalogue indisponible.');
  return data as Catalogue;
}

export type Challenge = ChallengeSummary & {
  question: string;
  choice_a: string | null;
  choice_b: string | null;
  choice_c: string | null;
  unit: string | null;
  expected_answer: string;
  accepted_forms: string[] | null;
  rejected_forms: string[] | null;
  explanation: string;
  precision_rule: string | null;
};

export async function fetchChallenge(id: string): Promise<Challenge> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.rpc('haiko_challenge', { p_id: id });
  if (error) throw error;
  if (!data) throw new Error('Défi indisponible.');
  return data as Challenge;
}

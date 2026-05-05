import type { SupabaseClient } from "@supabase/supabase-js";
import { findTopUserGameScore, insertScore } from "../repositories/scores.repository";

export function getUserGameScore(client: SupabaseClient, userId: string, gameId: string) {
  return findTopUserGameScore(client, userId, gameId);
}

export async function saveGameScore(
  client: SupabaseClient,
  userId: string,
  gameId: string,
  score: number,
): Promise<void> {
  return insertScore(client, userId, gameId, score);
}
import { saveGameScore as saveGameScoreFromApi } from "../../../../../packages/api/src";
import { supabase } from "../../../supabase";

export async function saveGameScore(
  userId: string,
  gameId: string,
  score: number,
): Promise<void> {
  return saveGameScoreFromApi(supabase, userId, gameId, score);
}

import { endMatch as endMatchFromApi } from "../../../../../packages/api/src";
import { supabase } from "../../../supabase";

export async function endMatch(matchId: string): Promise<void> {
  return endMatchFromApi(supabase, matchId);
}

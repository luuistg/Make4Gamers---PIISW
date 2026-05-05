import type { SupabaseClient } from "@supabase/supabase-js";

export async function findTopUserGameScore(
  client: SupabaseClient,
  userId: string,
  gameId: string,
): Promise<number | null> {
  const { data, error } = await client
    .from("scores")
    .select("score")
    .eq("user_id", userId)
    .eq("game_id", gameId)
    .order("score", { ascending: false })
    .limit(1);

  if (error) {
    throw new Error(error.message || "No se pudo recuperar el score");
  }

  if (!data || data.length === 0) return null;
  return data[0].score as number;
}

export async function insertScore(
  client: SupabaseClient,
  userId: string,
  gameId: string,
  score: number,
): Promise<void> {
  // Prevenir duplicados: verificar si hay un score idéntico creado en los últimos 2 segundos
  const twoSecondsAgo = new Date(Date.now() - 2000).toISOString();
  
  const { data: recentScore } = await client
    .from("scores")
    .select("id, created_at")
    .eq("user_id", userId)
    .eq("game_id", gameId)
    .eq("score", score)
    .gte("created_at", twoSecondsAgo)
    .limit(1);

  if (recentScore && recentScore.length > 0) {
    console.log("[insertScore] Score duplicado detectado, ignorando insert");
    return;
  }

  const { error } = await client
    .from("scores")
    .insert([
      {
        user_id: userId,
        game_id: gameId,
        score: score,
        created_at: new Date().toISOString(),
      },
    ]);

  if (error) {
    throw new Error(error.message || "No se pudo guardar el score");
  }
}
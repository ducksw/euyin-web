import { supabase } from "./supabase.js";

export function listenUserStatus(userId, callback) {
  const channel = supabase
    .channel(`user-status-${userId}`)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "users",
        filter: `id=eq.${userId}`
      },
      (payload) => {
        callback(payload.new.last_seen);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

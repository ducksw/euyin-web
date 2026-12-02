import { supabase } from "../service/supabase.js";

let heartbeat = null;
let visibilityHandler = null;

export function isUserOnline(lastSeen) {
  if (!lastSeen) return false;

  const difference = Date.now() - new Date(lastSeen).getTime();

  return difference < 60000;
}

export async function startOnlineStatus() {
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) return;

  stopOnlineStatus();

  async function updateLastSeen() {
    if (document.visibilityState !== "visible") return;

    const { error } = await supabase
      .from("users")
      .update({
        last_seen: new Date().toISOString()
      })
      .eq("id", user.id);

    if (error) {
      console.error("Error actualizando last_seen:", error.message);
    }
  }

  visibilityHandler = () => {
    if (document.visibilityState === "visible") {
      updateLastSeen();
    }
  };

  document.addEventListener("visibilitychange", visibilityHandler);

  await updateLastSeen();

  heartbeat = setInterval(updateLastSeen, 30000);
}

export function stopOnlineStatus() {
  if (heartbeat) {
    clearInterval(heartbeat);
    heartbeat = null;
  }

  if (visibilityHandler) {
    document.removeEventListener("visibilitychange", visibilityHandler);
    visibilityHandler = null;
  }
}

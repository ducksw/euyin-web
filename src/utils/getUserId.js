import { supabase } from "../service/supabase.js";

export async function getUserId() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    console.error("No se pudo obtener el usuario:", error);
    return null;
  }

  return user.id;
}

import { supabase } from "./supabase.js";

export async function getReplies() {
    const { data, error } = await supabase
        .from("replies")
        .select(
            `
      id,
      content,
      created_at,
      user_id,
      users (
        id,
        name,
        avatar_url,
        role_id
      )
    `,
        )
        // .eq("post_id", postId)
        .order("created_at", { ascending: true });

    if (error) {
        console.error("Error al obtener respuestas:", error);
        return [];
    }

    return data;
}

export async function createReply({ postId, userId, content }) {
    const { data, error } = await supabase
        .from("replies")
        .insert({
            post_id: postId,
            user_id: userId,
            content,
        })
        .select()
        .single();

    if (error) {
        console.error("Error al crear respuesta:", error);
        return null;
    }

    return data;
}

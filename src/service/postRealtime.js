import { supabase } from "./supabase.js";

export function listenPosts(callback) {
    const channel = supabase
        .channel("posts-changes")
        .on(
            "postgres_changes",
            {
                event: "INSERT",
                schema: "public",
                table: "posts",
            },
            (payload) => {
                console.log("Nuevo post:", payload.new);
                callback(payload.new);
            },
        )
        .subscribe((status) => {
            console.log("Realtime posts:", status);
        });

    return channel;
}

export function listenReplies(threadId, callback) {
    const channel = supabase
        .channel(`replies-${threadId}-${Date.now()}`)
        .on(
            "postgres_changes",
            {
                event: "INSERT",
                schema: "public",
                table: "replies",
                filter: `post_id=eq.${threadId}`,
            },
            (payload) => {
                console.log("NUEVA RESPUESTA:", payload.new);
                callback(payload.new);
            },
        )
        .subscribe((status) => {
            console.log("Realtime replies:", status);
        });

    return channel;
}

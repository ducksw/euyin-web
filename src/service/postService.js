import { supabase } from "./supabase.js";

// =====================================
// TRAER POSTS SIN RESPUESTAS
// =====================================

export async function getPosts(legionId) {
    const start = performance.now();

    const { data, error } = await supabase
        .from("posts")
        .select(
            `
            id,
            title,
            content,
            image_url,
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
        .eq("legion_id", legionId)
        .order("created_at", { ascending: false })
        .limit(20);

    console.log(`getPosts: ${(performance.now() - start).toFixed(2)} ms`);

    if (error) {
        console.error("Error al obtener publicaciones:", error);
        return [];
    }

    return data;
}

// =====================================
// TRAER POSTS CON RESPUESTAS
// =====================================

export async function getPostsReplies(legionId) {
    const { data, error } = await supabase
        .from("posts")
        .select(
            `
            id,
            title,
            content,
            image_url,
            created_at,
            legion_id,
            user_id,
            users (
                id,
                name,
                avatar_url,
                role_id
            ),
            replies (
                id,
                content,
                image_url,
                created_at,
                user_id,
                users (
                    id,
                    name,
                    avatar_url,
                    role_id
                )
            )
        `,
        )
        .eq("legion_id", legionId)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error al obtener publicaciones:", error);
        return [];
    }

    return data;
}

// =====================================
// SUBIR IMAGEN A SUPABASE STORAGE
// =====================================

export async function uploadImage(file, folder = "posts") {
    if (!file) return null;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        throw new Error("Formato de imagen no permitido.");
    }

    const MAX_SIZE = 5 * 1024 * 1024;

    if (file.size > MAX_SIZE) {
        throw new Error("La imagen no puede superar los 5 MB.");
    }

    const extension = file.type.split("/")[1];
    const fileName = `${folder}/${crypto.randomUUID()}.${extension}`;

    const { data, error } = await supabase.storage.from("posts").upload(fileName, file, {
        contentType: file.type,
        upsert: false,
    });

    if (error) {
        console.error("Error al subir imagen:", error);
        throw error;
    }

    const { data: publicData } = supabase.storage.from("posts").getPublicUrl(data.path);

    return publicData.publicUrl;
}

// =====================================
// CREAR POST
// =====================================

export async function createPost({ legionId, userId, title, content, image = null }) {
    try {
        let imageUrl = null;

        if (image) {
            imageUrl = await uploadImage(image, "posts");
        }

        const { data, error } = await supabase
            .from("posts")
            .insert({
                legion_id: legionId,
                user_id: userId,
                title,
                content,
                image_url: imageUrl,
            })
            .select()
            .single();

        if (error) throw error;

        return data;
    } catch (error) {
        console.error("Error al crear publicación:", error);
        return null;
    }
}

// =====================================
// CREAR REPLY
// =====================================

export async function createReply({ postId, userId, content, image = null }) {
    try {
        let imageUrl = null;

        if (image) {
            imageUrl = await uploadImage(image, "replies");
        }

        const { data, error } = await supabase
            .from("replies")
            .insert({
                post_id: postId,
                user_id: userId,
                content,
                image_url: imageUrl,
            })
            .select()
            .single();

        if (error) throw error;

        return data;
    } catch (error) {
        console.error("Error al crear respuesta:", error);
        return null;
    }
}

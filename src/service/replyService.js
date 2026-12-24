import { supabase } from "./supabase.js";

// =====================================
// OBTENER RESPUESTAS
// =====================================

export async function getReplies() {
    const { data, error } = await supabase
        .from("replies")
        .select(
            `
            id,
            content,
            image_url,
            created_at,
            user_id,
            post_id,
            users (
                id,
                name,
                avatar_url,
                role_id
            )
        `,
        )
        .order("created_at", { ascending: true });

    if (error) {
        console.error("Error al obtener respuestas:", error);
        return [];
    }

    return data;
}

// =====================================
// CREAR RESPUESTA
// =====================================

export async function createReply({ postId, userId, content, image = null }) {
    try {
        let imageUrl = null;

        // SUBIR IMAGEN A STORAGE
        if (image) {
            const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

            if (!allowedTypes.includes(image.type)) {
                throw new Error("Formato de imagen no permitido.");
            }

            if (image.size > 5 * 1024 * 1024) {
                throw new Error("La imagen no puede superar los 5 MB.");
            }

            const extension = image.type.split("/")[1];

            const fileName = `replies/${crypto.randomUUID()}.${extension}`;

            const { data: uploadData, error: uploadError } = await supabase.storage.from("posts").upload(fileName, image, {
                contentType: image.type,
                upsert: false,
            });

            if (uploadError) throw uploadError;

            const { data: publicData } = supabase.storage.from("posts").getPublicUrl(uploadData.path);

            imageUrl = publicData.publicUrl;
        }

        // GUARDAR RESPUESTA EN LA BASE DE DATOS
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

import { supabase } from "./supabase.js";

export async function uploadImage(file, folder = "posts") {
    if (!file) return null;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        throw new Error("Formato de imagen no permitido.");
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error("La imagen no puede superar los 5 MB.");
    }

    const extension = file.type.split("/")[1];
    const fileName = `${folder}/${crypto.randomUUID()}.${extension}`;

    const { data, error } = await supabase.storage.from("posts").upload(fileName, file, {
        contentType: file.type,
        upsert: false,
    });

    if (error) throw error;

    const { data: publicData } = supabase.storage.from("posts").getPublicUrl(data.path);

    return publicData.publicUrl;
}

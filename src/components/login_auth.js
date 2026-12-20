import { supabase } from "../service/supabase.js";

async function signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: window.location.origin,
        },
    });

    if (error) {
        console.error(error.message);
    }
}

async function logOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
        console.error(error.message);
    }
}

export { signInWithGoogle, logOut };

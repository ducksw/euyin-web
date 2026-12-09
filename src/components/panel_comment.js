import { getUser } from "../service/get_auth_user.js";
import { supabase } from "../service/supabase.js";

const panel_comment = document.getElementById("panel_comment");

async function panelComment(authUser) {
  const user = await getUser(authUser.id);

  panel_comment.innerHTML = `
    <div>
    </div>
  `
}

async function init() {
  const { data: { session } } = await supabase.auth.getSession();

  panelComment(session?.user ?? null);
}

init()

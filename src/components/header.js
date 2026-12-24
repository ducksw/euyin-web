import { getUser } from "../service/get_auth_user.js";
import { supabase } from "../service/supabase.js";
import { signInWithGoogle, logOut } from "./login_auth.js";
import { startOnlineStatus, stopOnlineStatus } from "../utils/userOnline.js";

const header = document.querySelector("#header");
const header_mobile = document.querySelector("#header_mobile");

header.innerHTML = `
    <nav class="d-flex justify-content-between align-items-center w-100">
        <div class="d-flex gap-4">
            <div class="d-flex align-items-center">
                <img id="icon" src="./src/image/icon-color.png">
                <span class="title-web">IMPERIO EUYIN</span>
            </div>
            <div class="d-flex gap-2 align-items-center" id="nav">
                <a href="./" class="nav-link-header">Principal</a>
                <a href="#" class="nav-link-header">Leaderboards</a>
                <a href="#" class="nav-link-header">Dibujos</a>
                <a href="#" class="nav-link-header">Bans</a>
                <a href="#" class="nav-link-header">Clubs</a>
                <a href="./download.html" class="nav-link-header">Download</a>
                <a href="#" class="nav-link-header">Staff</a>
            </div>
        </div>

        <div id="btn_log" class="btn_log">
            <a href="#"  class="d-flex align-items-center gap-2 rounded border border-dark p-1 small text-decoration-none text-light justify-content-center link_login" style="max-width: 100%; width: 100px;" id="signWithGoogle"><img src="./src/image/login.svg" style="max-width: 100%; width: 20px;">Entrar</a>
        </div>
        <div class="gap-3" id="profile_box" style="display: none;">
            <div class="d-flex align-items-center">
                <a href="#"><img src="./src/image/notifications_slash_icon.svg" style="width: 20px;"></a>
            </div>
            <a href="#" class="text-decoration-none text-light" id="profile"></a>
        </div>
    </nav>
`;

header_mobile.innerHTML = `
    <div class="d-flex gap-2 align-items-center" id="nav_mobile">
        <a href="./" class="nav-link-header">Principal</a>
        <a href="#" class="nav-link-header">Leaderboards</a>
        <a href="#" class="nav-link-header">Dibujos</a>
        <a href="#" class="nav-link-header">Bans</a>
        <a href="#" class="nav-link-header">Clubs</a>
        <a href="./download.html" class="nav-link-header">Download</a>
        <a href="#" class="nav-link-header">Staff</a>
    </div>
`;

function renderSkeleton() {
    profile.innerHTML = `
        <div class="d-flex gap-2 align-items-center">
            <div class="skeleton skeleton-avatar"></div>
            <div class="skeleton skeleton-name"></div>
            <div class="skeleton skeleton-button"></div>
        </div>
    `;
}

// BUTTONS LOGIN WITH GOOGLE
const btnLogin = document.querySelector("#signWithGoogle");
const btn_entrar = document.querySelector("#btn_entrar");

btnLogin.addEventListener("click", async () => {
    await signInWithGoogle();
});

if (btn_entrar) {
    btn_entrar.addEventListener("click", async () => {
        await signInWithGoogle();
    });
}

async function renderUser(authUser) {
    if (!authUser) {
        document.querySelector("#btn_log").style.display = "flex";
        document.querySelector("#profile_box").style.display = "none";
        if (btn_entrar) {
            btn_entrar.style.display = "flex";
        }
        return;
    }

    document.querySelector("#btn_log").style.display = "none";
    document.querySelector("#profile_box").style.display = "flex";

    if (btn_entrar) {
        btn_entrar.style.display = "none";
    }

    renderSkeleton();

    // Consultar registro completo de public.users
    const user = await getUser(authUser.id);

    const profileBox = document.querySelector("#profile");

    profileBox.innerHTML = `
    <div class="d-flex gap-2 align-items-center" id="btn_profile">
    <div class="header_avatar">
      <img class="image_profile rounded" src="${user.avatar_url}">
    </div>

    <span class="profile_user_name" style="font-size: 13px;">${user.name}</span>

    <div class="d-flex" style="margin-left: 5px;">
      <a href="#" id="btn_logout" class="border border-dark rounded" style="padding: 3px;">
        <img src="../src/image/sign_out_icon.svg" style="width: 20px;">
      </a>
    </div>
  </div>
  `;

    // URL DIRECT PROFILE
    profileBox.href = `profile.html?profile=${user.name}`;

    const btnLogout = document.querySelector("#btn_logout");

    btnLogout.addEventListener("click", async () => {
        stopOnlineStatus();

        const cf = confirm("¿Quieres cerrar sesión?");
        if (cf) {
            await logOut();
        }
    });
}

// ACTIVE BG COLOR IN LINK (Q)
const currentPath = window.location.pathname;
const links = nav.querySelectorAll(".nav-link-header");

links.forEach((link) => {
    const rawHref = link.getAttribute("href");

    if (!rawHref) return;

    const fileName = rawHref.split("/").pop();

    if (fileName && currentPath.includes(fileName)) {
        link.classList.add("active");
    } else if ((currentPath === "/" || currentPath.endsWith("/")) && fileName === "panel.html") {
        link.classList.add("active");
    }
});

async function init() {
    const {
        data: { session },
    } = await supabase.auth.getSession();
    renderUser(session?.user ?? null);
}

supabase.auth.onAuthStateChange((event, session) => {
    renderUser(session?.user ?? null);
});

init();
startOnlineStatus();

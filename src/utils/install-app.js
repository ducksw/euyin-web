const installButton = document.getElementById("installApp");
const installAppIOs = document.getElementById("installAppIOs");

let deferredPrompt = null;

// Detectar si es iPhone o iPad
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

// Detectar si ya está instalada
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

// Capturar evento de instalación en Android
window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;

    installButton.style.display = "block";
});

// Acción del botón
installButton.addEventListener("click", async () => {
    if (isStandalone) {
        alert("EUYIN ya está instalada.");
        return;
    }

    // Android
    if (deferredPrompt) {
        deferredPrompt.prompt();

        const result = await deferredPrompt.userChoice;

        if (result.outcome === "accepted") {
            console.log("EUYIN instalada");
        }

        deferredPrompt = null;
        return;
    }

    alert("Busca la opción 'Instalar aplicación' en tu navegador.");
});

installAppIOs.onclick = () => {
    // iPhone
    if (isIOS) {
        alert("Para instalar EUYIN:\n\n" + "1. Abre esta página en Safari.\n" + "2. Pulsa el botón Compartir.\n" + "3. Selecciona 'Añadir a pantalla de inicio'.\n" + "4. Pulsa Añadir.");

        return;
    }
};

// Ocultar botón si ya está instalada
if (isStandalone) {
    installButton.style.display = "none";
}

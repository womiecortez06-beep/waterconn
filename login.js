(function () {
    "use strict";

    const SESSION_KEY = "sulopWaterConnectMirror.demoAuth";
    const DEMO_EMAIL = "admin@sulopwater.gov.ph";
    const DEMO_PASSWORD = "SulopDemo2026!";

    if (window.location.search) {
        window.history.replaceState(null, "", `${window.location.pathname}${window.location.hash}`);
    }

    if (window.sessionStorage.getItem(SESSION_KEY) === "super-admin") {
        window.location.replace("dashboard.html");
        return;
    }

    document.querySelector("#login-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const email = String(formData.get("email") || "").trim().toLowerCase();
        const password = String(formData.get("password") || "");
        const error = document.querySelector("#login-error");

        if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
            error.textContent = "The email or password is incorrect. Use the demo credentials shown above.";
            return;
        }

        window.sessionStorage.setItem(SESSION_KEY, "super-admin");
        window.location.assign("dashboard.html");
    });
}());

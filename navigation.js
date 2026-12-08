(function () {
    "use strict";

    const groups = [
        { title: "Main", items: [["Dashboard", "dashboard.html", "home"]] },
        { title: "Consumer Management", items: [
            ["Consumer Verification", "pages/consumer-verification.html", "verify"],
            ["Consumers", "pages/consumers.html", "people"],
            ["Household Map", "pages/household-map.html", "map"],
            ["Water Accounts", "pages/water-accounts.html", "account"],
            ["Meters", "pages/meters.html", "meter"]
        ] },
        { title: "Billing & Payments", items: [
            ["Bills", "pages/bills.html", "bill"],
            ["Rates", "pages/rates.html", "rates"],
            ["Payments", "pages/payments.html", "payment"],
            ["Payments Verification", "pages/payment-verification.html", "verify"],
            ["Payment History", "pages/payment-history.html", "history"],
            ["Receipts", "pages/receipts.html", "receipt"]
        ] },
        { title: "Service Management", items: [["Service Requests", "pages/service-requests.html", "service"]] },
        { title: "Communication", items: [
            ["Notifications", "pages/notifications.html", "notification"],
            ["Announcements", "pages/announcements.html", "announcement"]
        ] },
        { title: "Reporting", items: [["Reports & AI Insights", "pages/reports.html", "reports"]] },
        { title: "System", items: [
            ["User Management", "pages/users.html", "people"],
            ["Trash", "pages/trash.html", "trash"],
            ["Audit Logs", "pages/audit-logs.html", "history"]
        ] }
    ];

    const paths = {
        "index.html": "dashboard",
        "dashboard.html": "dashboard",
        "users.html": "users",
        "consumers.html": "consumers",
        "payments.html": "payments",
        "payment-history.html": "payment-history",
        "reports.html": "reports",
        "notifications.html": "notifications",
        "settings.html": "settings",
        "trash.html": "trash",
        "bills.html": "bills",
        "household-map.html": "household-map",
        "payment-verification.html": "payment-verification",
        "water-accounts.html": "water-accounts",
        "meters.html": "meters",
        "rates.html": "rates",
        "service-requests.html": "service-requests",
        "receipts.html": "receipts",
        "announcements.html": "announcements",
        "audit-logs.html": "audit-logs",
        "consumer-verification.html": "consumer-verification"
    };

    const icons = {
        home: '<path d="m3 12.5 9-8.5 9 8.5M5 10.5V20h14v-9.5"/>',
        people: '<path d="M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 8v-1a4 4 0 0 0-3-3.87M20 3.13a4 4 0 0 1 0 7.75"/>',
        map: '<path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>',
        account: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 15.5v-7Zm0 0h16M8 12h8"/>',
        meter: '<path d="M7 3h10v5l-2 2v7a3 3 0 1 1-6 0v-7L7 8V3Zm2 5h6"/>',
        bill: '<path d="M7 4h9l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm9 0v4h4M8 12h8M8 16h8"/>',
        rates: '<path d="M12 1v22M17 5.5A3.5 3.5 0 0 0 12 3a3.5 3.5 0 0 0 0 7 3.5 3.5 0 0 1 0 7 3.5 3.5 0 0 1-5-2.5"/>',
        payment: '<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h13A2.5 2.5 0 0 1 21 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 15.5v-7Zm0 4h18"/>',
        verify: '<path d="m7 12.5 3 3 7-8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z"/>',
        history: '<path d="M12 6v6l4 2M22 12A10 10 0 1 1 12 2a10 10 0 0 1 10 10Z"/>',
        receipt: '<path d="M8 3h8l4 4v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm4 5h4M8 13h8"/>',
        service: '<path d="M7 7h10v10H7zm2 4h6m-6 0v6m6-6v6"/>',
        notification: '<path d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0"/>',
        announcement: '<path d="M5 19V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V19H5Zm2-6h10"/>',
        reports: '<path d="M5 18V9m7 9V5m7 13v-7"/>',
        trash: '<path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>'
    };

    function linkHref(target) {
        return window.location.pathname.toLowerCase().includes("/pages/") ? `../${target}` : target;
    }

    function activePage() {
        const segments = window.location.pathname.split("/").filter(Boolean);
        const filename = segments[segments.length - 1] || "index.html";
        return paths[filename] || "dashboard";
    }

    function renderNavigation(mobile) {
        const active = activePage();
        return groups.map((group) => `
            <section class="nav-group" aria-label="${group.title}">
                <h2 class="nav-group-title">${group.title}</h2>
                ${group.items.map(([label, target, icon]) => {
                    const targetPage = paths[target.split("/").pop()] || "";
                    const isActive = targetPage === active;
                    const unread = label === "Notifications" ? window.WaterStore.get("notifications").filter((item) => item.status === "unread").length : 0;
                    return `<a class="nav-link${isActive ? " active" : ""}" href="${linkHref(target)}" aria-label="${label}${unread ? `, ${unread} unread` : ""}" title="${label}"${isActive ? ' aria-current="page"' : ""}>
                        <span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</svg></span>
                        <span>${label}</span>${unread ? `<span class="badge badge-danger">${unread}</span>` : ""}
                    </a>`;
                }).join("")}
            </section>`).join("");
    }

    function mountNavigation() {
        const sidebarNav = document.querySelector("#sidebar-nav");
        const mobileNav = document.querySelector("#mobile-nav");
        if (sidebarNav) sidebarNav.innerHTML = renderNavigation(false);
        if (mobileNav) mobileNav.innerHTML = renderNavigation(true);
    }

    document.addEventListener("click", (event) => {
        const menuButton = event.target.closest("[data-mobile-menu]");
        if (menuButton) {
            const menu = document.querySelector("#mobile-nav");
            const open = menu.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(open));
            return;
        }
        const sidebarButton = event.target.closest("[data-sidebar-toggle]");
        if (sidebarButton) {
            const collapsed = document.querySelector(".app-shell").classList.toggle("sidebar-collapsed");
            sidebarButton.setAttribute("aria-pressed", String(collapsed));
            sidebarButton.setAttribute("aria-label", collapsed ? "Expand sidebar" : "Collapse sidebar");
            return;
        }
        const profileButton = event.target.closest("[data-profile-menu]");
        if (profileButton) {
            const menu = profileButton.closest(".profile-menu");
            menu.classList.toggle("open");
            profileButton.setAttribute("aria-expanded", String(menu.classList.contains("open")));
            return;
        }
        if (!event.target.closest(".profile-menu")) {
            const menu = document.querySelector(".profile-menu");
            if (menu) {
                menu.classList.remove("open");
                menu.querySelector("[data-profile-menu]")?.setAttribute("aria-expanded", "false");
            }
        }
    });

    window.WaterNavigation = { mount: mountNavigation, linkHref };
}());

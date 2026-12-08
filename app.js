(function () {
    "use strict";

    const UI = window.WaterUI;
    const AUTH_KEY = "sulopWaterConnectMirror.demoAuth";
    const pageKey = document.body.dataset.page || "dashboard";
    const meta = {
        dashboard: ["Super Admin Dashboard", "Operations overview"],
        users: ["Staff User Management", "Manage staff accounts and access status."],
        consumers: ["Consumers", "Search, review, and manage water consumer records."],
        payments: ["Payments", "Review the local payment ledger and submit demo transactions."],
        "payment-history": ["Payment History", "Review payment records and their demo status."],
        reports: ["Reports & Analytics", "Filter local demo records, print summaries, or export CSV."],
        notifications: ["Notifications", "Recent system updates and billing alerts."],
        settings: ["Profile & Settings", "Manage the demo profile and browser preferences."],
        trash: ["Trash", "Restore records that were moved out of the active lists."],
        bills: ["Bills", "View current sample billing records and balances."],
        "household-map": ["Household Map", "Explore only consumer locations explicitly entered into this browser demo."],
        "payment-verification": ["Payment Verification Center", "Review pending demo payments; no real payment is verified."],
        "water-accounts": ["Water Accounts", "Review consumer account statuses in the local demo."],
        meters: ["Meters", "Meter inventory and readings for the mirror demo."],
        rates: ["Water Rates", "Water-rate configuration reference."],
        "service-requests": ["Service Requests", "Service-request workspace."],
        receipts: ["Receipts", "Receipts for payments marked verified in this demo."],
        announcements: ["Announcements", "Water utility notices."],
        "audit-logs": ["Audit Logs", "Recent browser-demo actions."],
        "consumer-verification": ["Consumer Verification", "Review consumer registration status in the demo."]
    };

    function linkPrefix() {
        return location.pathname.toLowerCase().includes("/pages/") ? "../" : "";
    }

    function shell() {
        const [title] = meta[pageKey] || meta.dashboard;
        const prefix = linkPrefix();
        const profile = window.WaterStore.get("profile");
        const unread = window.WaterStore.get("notifications").filter((item) => item.status === "unread").length;
        const initial = (profile.name || "A").trim().charAt(0).toUpperCase();
        return `<div class="app-shell">
            <aside class="sidebar" aria-label="Primary navigation">
                <a class="brand" href="${prefix}dashboard.html" aria-label="Sulop WaterConnect home">
                    <span class="brand-seals">
                        <img src="${prefix}assets/images/municipality-of-sulop-seal.png" alt="Municipality of Sulop seal">
                        <img src="${prefix}assets/images/davao-del-sur-state-college.png" alt="Davao del Sur State College seal">
                    </span>
                    <span class="brand-copy"><small>SULOP</small><strong>WaterConnect</strong></span>
                </a>
                <nav id="sidebar-nav" class="sidebar-nav"></nav>
                <div class="sidebar-user"><div class="signed-in">
                    <div class="signed-in-label">SIGNED IN · DEMO</div>
                    <div class="user-identity"><div class="user-avatar">${UI.escapeHTML(initial)}</div><div><strong>${UI.escapeHTML(profile.name)}</strong><span>${UI.escapeHTML(profile.email)}</span></div></div>
                    <div class="user-actions"><a href="${prefix}pages/settings.html">Profile</a><a href="${prefix}index.html" data-demo-logout>Log out</a></div>
                </div></div>
            </aside>
            <div class="main-column">
                <header class="topbar">
                    <button class="sidebar-toggle" type="button" aria-label="Collapse sidebar" aria-pressed="false" data-sidebar-toggle>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16M4 12h16M4 19h16M9 5v14"/></svg>
                    </button>
                    <button class="mobile-menu-button" type="button" aria-label="Open navigation menu" aria-expanded="false" data-mobile-menu>
                        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
                    </button>
                    <a class="mobile-brand" href="${prefix}dashboard.html"><img src="${prefix}assets/images/municipality-of-sulop-seal.png" alt=""><img src="${prefix}assets/images/davao-del-sur-state-college.png" alt=""><strong>SULOP<br>WaterConnect</strong></a>
                    <div class="page-heading"><h1>${UI.escapeHTML(title)}</h1></div>
                    <div class="topbar-actions">
                        <a class="icon-button" href="${prefix}pages/notifications.html" aria-label="Notifications${unread ? `, ${unread} unread` : ""}" title="Notifications">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0"/></svg>${unread ? `<span class="notification-count">${unread}</span>` : ""}
                        </a>
                        <div class="profile-menu"><button class="profile-button" type="button" aria-expanded="false" data-profile-menu>${UI.escapeHTML(profile.name)} <span aria-hidden="true">⌄</span></button>
                            <div class="profile-menu-list"><a href="${prefix}pages/settings.html">Profile & settings</a><a href="${prefix}index.html" data-demo-logout>Log out</a></div>
                        </div>
                    </div>
                </header>
                <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation"></nav>
                <main id="page-content" class="page-main" tabindex="-1"></main>
                <footer class="page-footer">Sulop WaterConnect · Standalone HTML mirror · Browser-local demo mode</footer>
            </div>
        </div><div id="modal-root"></div>`;
    }

    function pageIntro(description, actions) {
        return `<div class="page-intro"><div><h2>${meta[pageKey]?.[0] || "WaterConnect"}</h2><p>${description}</p></div>${actions || ""}</div>`;
    }

    function consumerById(id) {
        return window.WaterStore.get("consumers").find((item) => item.id === id);
    }

    function consumerRows(items, withActions) {
        if (!items.length) return `<tr><td colspan="${withActions ? 8 : 7}">${UI.emptyState("No consumers found", "Try changing the search or filters, or add a new consumer record.")}</td></tr>`;
        return items.map((consumer) => {
            const status = UI.billStatus(consumer);
            return `<tr>
                <td><strong>${UI.escapeHTML(consumer.name)}</strong><span class="table-sub">${UI.escapeHTML(consumer.email || "No email on record")}</span></td>
                <td>${UI.escapeHTML(consumer.account)}</td><td>${UI.escapeHTML(consumer.barangay || "—")}</td>
                <td>${UI.escapeHTML(consumer.address || "—")}</td><td>${UI.escapeHTML(consumer.classification)}</td>
                <td>${UI.badge(consumer.registration)}</td><td>${UI.badge(consumer.status)}<span class="table-sub">${UI.badge(status)}</span></td>
                ${withActions ? `<td><div class="action-row"><button class="btn btn-secondary btn-small" data-action="view-consumer" data-id="${consumer.id}">View</button><button class="btn btn-secondary btn-small" data-action="edit-consumer" data-id="${consumer.id}">Edit</button><button class="btn btn-danger btn-small" data-action="trash-record" data-type="consumers" data-id="${consumer.id}">Trash</button></div></td>` : ""}
            </tr>`;
        }).join("");
    }

    function renderConsumers() {
        const consumers = window.WaterStore.get("consumers");
        const count = (classification) => consumers.filter((record) => !classification || record.classification === classification).length;
        const cards = [["Total consumers", "", consumers.length], ["Residential", "Residential", count("Residential")], ["Commercial", "Commercial", count("Commercial")], ["Institutional", "Institutional", count("Institutional")], ["Industrial", "Industrial", count("Industrial")]];
        return `${pageIntro("Search by name, account, email, phone, address, or barangay.", `<button class="btn btn-primary" data-action="new-consumer">Add consumer</button>`)}
            <div class="demo-banner"><strong>Standalone sample records:</strong> consumer entries are separate from the Laravel database. New records stay in this browser's LocalStorage.</div>
            <section class="summary-grid" aria-label="Consumer classifications">${cards.map(([label, classification, total]) => `<button class="summary-card classification-card" type="button" data-classification="${classification}" aria-label="Filter ${label}"><span class="summary-label">${label}</span><p class="summary-value">${total}</p><span class="summary-help">Select to filter</span></button>`).join("")}</section>
            <section class="surface"><div class="section-head"><div><h2>Consumer Records</h2><p>Registration and account status are shown separately from bill payment status.</p></div><div class="action-row"><a class="btn btn-secondary btn-small" href="${linkPrefix()}pages/household-map.html">Household map</a></div></div>
                <div class="toolbar">
                    <div class="field search-field"><label for="consumer-search">Search consumers</label><input id="consumer-search" type="search" placeholder="Name, account, email, phone, address" data-live-search value="${UI.escapeHTML(document.querySelector("#consumer-search")?.value || "")}"></div>
                    <div class="field filter-field"><label for="consumer-classification">Classification</label><select id="consumer-classification" data-live-filter="classification"><option value="">All classifications</option>${["Residential", "Commercial", "Institutional", "Industrial"].map((item) => `<option>${item}</option>`).join("")}</select></div>
                    <div class="field filter-field"><label for="consumer-status">Account status</label><select id="consumer-status" data-live-filter="status"><option value="">All statuses</option>${["Active", "Inactive", "Suspended", "Closed"].map((item) => `<option>${item}</option>`).join("")}</select></div>
                    <button class="btn btn-secondary" data-action="clear-consumer-filters">Clear filters</button>
                </div>
                <div class="table-wrap"><table class="data-table"><thead><tr><th>Consumer</th><th>Account</th><th>Barangay</th><th>Service address</th><th>Classification</th><th>Registration</th><th>Status / bill</th><th>Actions</th></tr></thead><tbody id="consumer-table-body"></tbody></table></div>
                <div class="section-head"><p id="consumer-count" class="fine-print" style="margin:0"></p><a class="btn btn-secondary btn-small" href="${linkPrefix()}pages/trash.html">View Trash</a></div>
            </section>`;
    }

    function fillConsumerTable() {
        const body = document.querySelector("#consumer-table-body");
        if (!body) return;
        const query = document.querySelector("#consumer-search")?.value.trim().toLowerCase() || "";
        const classification = document.querySelector("#consumer-classification")?.value || "";
        const status = document.querySelector("#consumer-status")?.value || "";
        const filtered = window.WaterStore.get("consumers").filter((consumer) => {
            const searchText = [consumer.name, consumer.account, consumer.email, consumer.phone, consumer.address, consumer.barangay].join(" ").toLowerCase();
            return (!query || searchText.includes(query)) && (!classification || consumer.classification === classification) && (!status || consumer.status === status);
        });
        body.innerHTML = consumerRows(filtered, true);
        const count = document.querySelector("#consumer-count");
        if (count) count.textContent = `Showing ${filtered.length} of ${window.WaterStore.get("consumers").length} consumers`;
    }

    function userRows() {
        const query = document.querySelector("#user-search")?.value.trim().toLowerCase() || "";
        const statusFilter = document.querySelector("#user-status")?.value || "";
        const records = window.WaterStore.get("users").filter((user) =>
            (!query || `${user.name} ${user.email}`.toLowerCase().includes(query))
            && (!statusFilter || String(user.active) === statusFilter)
        );
        if (!records.length) return UI.emptyState("No staff accounts found", "Change the filters or create a new staff account.");
        return `<div class="table-wrap"><table class="data-table"><thead><tr><th>Staff member</th><th>Role</th><th>Status</th><th>Created</th><th>Action</th></tr></thead><tbody>${records.map((user) => `<tr>
            <td><strong>${UI.escapeHTML(user.name)}</strong><span class="table-sub">${UI.escapeHTML(user.email)}</span></td><td>${UI.escapeHTML(user.role)}</td><td>${UI.badge(user.active ? "Active" : "Inactive")}</td><td>${UI.date(user.createdAt)}</td>
            <td><div class="action-row"><button class="btn btn-secondary btn-small" data-action="edit-user" data-id="${user.id}">Edit</button><button class="btn ${user.active ? "btn-danger" : "btn-primary"} btn-small" data-action="toggle-user" data-id="${user.id}">${user.active ? "Deactivate" : "Reactivate"}</button><button class="btn btn-danger btn-small" data-action="trash-record" data-type="users" data-id="${user.id}">Trash</button></div></td></tr>`).join("")}</tbody></table></div>`;
    }

    function renderUsers() {
        const total = window.WaterStore.get("users").length;
        const active = window.WaterStore.get("users").filter((user) => user.active).length;
        return `${pageIntro("Staff accounts use the Water Staff or Super Admin labels shown in the Laravel interface.", `<button class="btn btn-primary" data-action="new-user">Create staff account</button>`)}
            <div class="demo-banner"><strong>Simulation:</strong> no accounts, passwords, authentication, or roles are created in Laravel. Staff records are stored locally in this browser.</div>
            <section class="summary-grid">${summaryCard("Staff accounts", total, "Local demo records", "#176b4d", "♧")}${summaryCard("Active", active, "Can be deactivated below", "#d4a72c", "✓")}${summaryCard("Inactive", total - active, "Can be reactivated", "#b83232", "◷")}${summaryCard("Deleted records", window.WaterStore.get("trashed").filter((item) => item.type === "users").length, "Available in Trash", "#66736d", "⌫")}</section>
            <section class="surface"><div class="section-head"><div><h2>Water Staff</h2><p>Filter, edit, activate, deactivate, or move demo records to Trash.</p></div><a class="btn btn-secondary btn-small" href="${linkPrefix()}pages/trash.html">Open Trash</a></div>
                <div class="toolbar"><div class="field search-field"><label for="user-search">Search staff</label><input id="user-search" type="search" placeholder="Name or email" data-live-search></div><div class="field filter-field"><label for="user-status">Account status</label><select id="user-status" data-live-filter="status"><option value="">All statuses</option><option value="true">Active</option><option value="false">Inactive</option></select></div></div>
                <div id="users-table">${userRows()}</div></section>`;
    }

    function paymentRows(payments) {
        if (!payments.length) return `<tr><td colspan="7">${UI.emptyState("No payments found", "Demo transactions will appear here.")}</td></tr>`;
        return payments.map((payment) => {
            const consumer = consumerById(payment.consumerId);
            return `<tr><td><strong>${UI.escapeHTML(payment.reference)}</strong><span class="table-sub">${UI.date(payment.createdAt)}</span></td>
                <td>${UI.escapeHTML(consumer?.name || "—")}<span class="table-sub">${UI.escapeHTML(consumer?.account || "")}</span></td>
                <td>${UI.peso(payment.amount)}</td><td>${UI.escapeHTML(payment.method)}</td><td>${UI.badge(UI.paymentStatusLabel(payment.status))}</td>
                <td>${payment.proofName ? `<button class="btn btn-secondary btn-small" data-action="proof-info" data-name="${UI.escapeHTML(payment.proofName)}">Proof file</button>` : "—"}</td>
                <td><div class="action-row"><button class="btn btn-secondary btn-small" data-action="payment-details" data-id="${payment.id}">Details</button>${payment.status === "PENDING" ? `<button class="btn btn-primary btn-small" data-action="approve-payment" data-id="${payment.id}">Verify demo</button><button class="btn btn-danger btn-small" data-action="reject-payment" data-id="${payment.id}">Reject</button>` : ""}</div></td></tr>`;
        }).join("");
    }

    function renderPayments(historyOnly, verificationOnly) {
        const allPayments = window.WaterStore.get("payments");
        let visible = allPayments;
        if (verificationOnly) visible = allPayments.filter((payment) => payment.status === "PENDING");
        if (historyOnly) visible = allPayments.filter((payment) => payment.status !== "PENDING");
        const outstanding = window.WaterStore.get("consumers").reduce((sum, item) => sum + UI.accountBalance(item), 0);
        const title = verificationOnly ? "Pending verification" : historyOnly ? "Payment history" : "Payment ledger";
        const intro = verificationOnly
            ? "Review reported transactions in this local demo. A verified demo payment updates its sample balance only."
            : historyOnly ? "Search payments by reference, consumer, method, or status." : "Use the GCash-labeled demo form to record a pending example transaction.";
        return `${pageIntro(intro, verificationOnly ? "" : `<button class="btn btn-primary" data-action="new-payment">Record demo payment</button>`)}
            <div class="demo-banner"><strong>No real payments:</strong> this mirror never contacts GCash or a payment gateway. Demo verification updates only LocalStorage and must not be used to claim money was received.</div>
            <section class="summary-grid">${summaryCard("Transactions", allPayments.length, "Local demo records", "#176b4d", "₱")}${summaryCard("Pending review", allPayments.filter((item) => item.status === "PENDING").length, "Not counted as paid", "#d4a72c", "◷")}${summaryCard("Verified sample", allPayments.filter((item) => item.status === "APPROVED").length, "Demo verification only", "#176b4d", "✓")}${summaryCard("Outstanding sample bills", UI.peso(outstanding), "Across current sample bills", "#b83232", "₱")}</section>
            <section class="surface"><div class="section-head"><div><h2>${title}</h2><p>Bill balances only change when a pending demo payment is explicitly marked verified.</p></div>${verificationOnly ? `<a class="btn btn-secondary btn-small" href="${linkPrefix()}pages/payments.html">Payment ledger</a>` : ""}</div>
                ${!verificationOnly ? `<div class="toolbar"><div class="field search-field"><label for="payment-search">Search payments</label><input id="payment-search" type="search" placeholder="Reference, consumer, method" data-live-search></div><div class="field filter-field"><label for="payment-status">Status</label><select id="payment-status" data-live-filter="status"><option value="">All statuses</option><option value="APPROVED">Verified</option><option value="PENDING">Pending review</option><option value="REJECTED">Rejected</option></select></div></div>` : ""}
                <div class="table-wrap"><table class="data-table"><thead><tr><th>Reference</th><th>Consumer</th><th>Amount</th><th>Method</th><th>Status</th><th>Proof</th><th>Actions</th></tr></thead><tbody id="payment-table-body">${paymentRows(visible)}</tbody></table></div></section>`;
    }

    function fillPayments(historyOnly) {
        const body = document.querySelector("#payment-table-body");
        if (!body) return;
        const query = document.querySelector("#payment-search")?.value.trim().toLowerCase() || "";
        const status = document.querySelector("#payment-status")?.value || "";
        const records = window.WaterStore.get("payments").filter((payment) => {
            const consumer = consumerById(payment.consumerId);
            const text = `${payment.reference} ${payment.method} ${consumer?.name || ""} ${consumer?.account || ""}`.toLowerCase();
            return (!historyOnly || payment.status !== "PENDING") && (!query || text.includes(query)) && (!status || payment.status === status);
        });
        body.innerHTML = paymentRows(records);
    }

    function renderBills() {
        const consumers = window.WaterStore.get("consumers").filter((item) => Number(item.amount) > 0);
        return `${pageIntro("Current-period bills are derived from sample consumer balances; billing history is not connected to Laravel.", `<a class="btn btn-secondary" href="${linkPrefix()}pages/payments.html">Payment ledger</a>`)}
            <div class="demo-banner"><strong>Bill status rule:</strong> paid means the saved paid amount covers the sample bill. An outstanding balance past its due date is labeled overdue; no-bill records are omitted.</div>
            <section class="surface"><div class="section-head"><div><h2>Billing Records</h2><p>Outstanding balances are calculated from each local consumer record.</p></div></div>
            <div class="toolbar"><div class="field search-field"><label for="bill-search">Search bills</label><input id="bill-search" type="search" placeholder="Bill, consumer, account" data-live-search></div><div class="field filter-field"><label for="bill-status">Bill status</label><select id="bill-status" data-live-filter="status"><option value="">All statuses</option><option>Paid</option><option>Unpaid</option><option>Overdue</option><option>Partially Paid</option></select></div></div>
            <div class="table-wrap"><table class="data-table"><thead><tr><th>Bill</th><th>Consumer</th><th>Period</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Due</th><th>Status</th></tr></thead><tbody id="bill-table-body"></tbody></table></div></section>`;
    }

    function fillBills() {
        const body = document.querySelector("#bill-table-body");
        if (!body) return;
        const query = document.querySelector("#bill-search")?.value.trim().toLowerCase() || "";
        const status = document.querySelector("#bill-status")?.value || "";
        const records = window.WaterStore.get("consumers").filter((consumer) => Number(consumer.amount) > 0).filter((consumer) => {
            const label = UI.billStatus(consumer);
            return (!status || status === label) && (!query || `${consumer.name} ${consumer.account} ${consumer.period}`.toLowerCase().includes(query));
        });
        body.innerHTML = records.length ? records.map((consumer) => `<tr><td><strong>BILL-${UI.escapeHTML(consumer.account)}</strong></td><td>${UI.escapeHTML(consumer.name)}</td><td>${UI.escapeHTML(consumer.period)}</td><td>${UI.peso(consumer.amount)}</td><td>${UI.peso(consumer.paid)}</td><td><strong>${UI.peso(UI.accountBalance(consumer))}</strong></td><td>${UI.date(consumer.dueDate)}</td><td>${UI.badge(UI.billStatus(consumer))}</td></tr>`).join("") : `<tr><td colspan="8">${UI.emptyState("No bills match", "Try a different search or status filter.")}</td></tr>`;
    }

    function renderNotifications() {
        const notifications = window.WaterStore.get("notifications");
        return `${pageIntro("Activity alerts saved in this browser demo.", `<button class="btn btn-secondary" data-action="mark-all-read">Mark all read</button>`)}
            <section class="surface"><div class="section-head"><div><h2>Recent updates</h2><p>${notifications.filter((item) => item.status === "unread").length} unread notification(s)</p></div></div>
            <div>${notifications.length ? notifications.map((item) => `<article class="notification-card${item.status === "unread" ? " unread" : ""}"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><h3>${UI.escapeHTML(item.title || "Water utility update")}</h3>${UI.badge(item.status)}</div>
            <p>${UI.escapeHTML(item.message)}</p><div class="notification-meta"><span>Type: ${UI.escapeHTML(item.type || "system")}</span><span>Created: ${UI.date(item.createdAt)}</span>
            <button class="btn btn-secondary btn-small" data-action="toggle-notification" data-id="${item.id}">${item.status === "unread" ? "Mark read" : "Mark unread"}</button></div></article>`).join("") : UI.emptyState("No notifications", "Activity and alerts will appear here.")}</div></section>`;
    }

    function renderSettings() {
        const profile = window.WaterStore.get("profile");
        const preferences = window.WaterStore.get("preferences");
        return `${pageIntro("Update the local profile label and interface preferences. No Laravel account settings are changed.", "")}
            <div class="demo-banner"><strong>Profile simulation:</strong> this changes only the display name and settings stored in this browser. It does not update a login or password.</div>
            <section class="surface"><div class="section-head"><div><h2>Profile Information</h2><p>Local demo identity.</p></div></div>
                <form id="settings-form" class="surface-body" style="display:grid;gap:20px">
                    <div class="field-row"><div class="field"><label for="profile-name">Full name</label><input id="profile-name" name="name" required maxlength="120" value="${UI.escapeHTML(profile.name)}"></div><div class="field"><label for="profile-email">Email</label><input id="profile-email" name="email" type="email" required maxlength="160" value="${UI.escapeHTML(profile.email)}"></div></div>
                    <div class="field-row"><div class="field"><label for="profile-role">Display role</label><select id="profile-role" name="role"><option${profile.role === "Super Admin" ? " selected" : ""}>Super Admin</option><option${profile.role === "Water Staff" ? " selected" : ""}>Water Staff</option><option${profile.role === "Consumer" ? " selected" : ""}>Consumer</option></select></div><div class="field"><label for="default-period">Default report period</label><select id="default-period" name="defaultPeriod">${["This month", "Last month", "This year"].map((period) => `<option${preferences.defaultPeriod === period ? " selected" : ""}>${period}</option>`).join("")}</select></div></div>
                    <label class="field" style="grid-template-columns:18px 1fr;align-items:center"><input type="checkbox" name="emailNotifications"${preferences.emailNotifications ? " checked" : ""}><span class="field-label">Show notification prompts in this browser</span></label>
                    <label class="field" style="grid-template-columns:18px 1fr;align-items:center"><input type="checkbox" name="compactTables"${preferences.compactTables ? " checked" : ""}><span class="field-label">Use compact data table spacing</span></label>
                    <div class="action-row"><button class="btn btn-primary" type="submit">Save preferences</button><button class="btn btn-secondary" type="reset">Reset form</button></div>
                </form></section>
            <section class="surface" style="margin-top:20px"><div class="section-head"><div><h2>Local demo data</h2><p>Records persist in this browser's LocalStorage and are not shared with Laravel.</p></div><button class="btn btn-danger" data-action="reset-demo">Reset sample data</button></div><div class="surface-body"><p class="fine-print">Reset replaces local browser demo records with the included sample workspace. It does not touch the Laravel database.</p></div></section>`;
    }

    function renderTrash() {
        const items = window.WaterStore.get("trashed");
        return `${pageIntro("Deleted demo records are retained here and can be restored. Nothing is permanently erased.", "")}
            <section class="surface"><div class="section-head"><div><h2>Recently deleted</h2><p>Records in Trash remain separate from the active list.</p></div></div>
                ${items.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Record type</th><th>Name</th><th>Identifier</th><th>Deleted</th><th>Action</th></tr></thead><tbody>${items.map((item) => {
                    const record = item.record;
                    return `<tr><td>${UI.escapeHTML(item.type === "users" ? "Staff account" : "Consumer")}</td><td><strong>${UI.escapeHTML(record.name)}</strong></td><td>${UI.escapeHTML(item.type === "users" ? record.email : record.account)}</td><td>${UI.date(item.deletedAt)}</td><td><button class="btn btn-primary btn-small" data-action="restore-record" data-id="${record.id}">Restore</button></td></tr>`;
                }).join("")}</tbody></table></div>` : UI.emptyState("Trash is empty", "Records moved from staff and consumer lists will appear here.")}</section>`;
    }

    function mapStatus(consumer) {
        const balance = UI.accountBalance(consumer);
        if (!Number(consumer.amount)) return "unknown";
        if (balance <= 0.005) return "paid";
        if (window.WaterStore.get("payments").some((payment) => payment.consumerId === consumer.id && payment.status === "PENDING")) return "pending";
        return UI.billStatus(consumer) === "Overdue" ? "overdue" : "unpaid";
    }

    function renderMap() {
        const consumers = window.WaterStore.get("consumers");
        const searchQuery = document.querySelector("#map-search")?.value.trim().toLowerCase() || "";
        const statusFilter = document.querySelector("#map-status")?.value || "";
        const periodFilter = document.querySelector("#map-period")?.value || "overall";
        const barangayFilter = document.querySelector("#map-barangay")?.value || "";
        const periods = [...new Set(consumers.map((consumer) => consumer.period).filter((period) => period && period !== "No bill issued"))];
        const barangays = [...new Set(consumers.map((consumer) => consumer.barangay).filter(Boolean))].sort();
        const visible = consumers.filter((consumer) => {
            const searchText = [consumer.name, consumer.account, consumer.address, consumer.barangay].join(" ").toLowerCase();
            return (!searchQuery || searchText.includes(searchQuery))
                && (!statusFilter || mapStatus(consumer) === statusFilter)
                && (!barangayFilter || consumer.barangay === barangayFilter)
                && (periodFilter === "overall" || consumer.period === periodFilter);
        });
        const located = visible.filter((consumer) => consumer.lat !== null && consumer.lat !== "" && consumer.lng !== null && consumer.lng !== "" && Number.isFinite(Number(consumer.lat)) && Number.isFinite(Number(consumer.lng)));
        const missing = visible.length - located.length;
        const statusLabels = { paid: "Paid", unpaid: "Unpaid", overdue: "Overdue", pending: "Payment pending", unknown: "No current bill / unknown" };
        const statusColors = { paid: "#16804a", unpaid: "#c53030", overdue: "#9b1c1c", pending: "#d69e00", unknown: "#718096" };
        const markers = located.map((consumer) => {
            const status = mapStatus(consumer);
            return `<button class="map-marker" type="button" style="background:${statusColors[status]}" title="${UI.escapeHTML(consumer.name)} · ${statusLabels[status]}" aria-label="${UI.escapeHTML(consumer.name)}, ${statusLabels[status]}" data-map-marker data-id="${consumer.id}" data-lat="${Number(consumer.lat)}" data-lng="${Number(consumer.lng)}" data-action="view-consumer"></button>`;
        }).join("");
        return `${pageIntro("Only coordinates entered on consumer records are shown. No coordinates are inferred or fabricated.", `<a class="btn btn-secondary" href="${linkPrefix()}pages/consumers.html">Manage consumer locations</a>`)}
            <div class="demo-banner"><strong>Location data note:</strong> sample accounts do not contain verified GPS coordinates by default. Add latitude and longitude to a consumer record before a marker can appear. Status represents the current sample bill; a pending demo payment is yellow until reviewed.</div>
            <form class="toolbar" id="map-filters"><div class="field search-field"><label for="map-search">Search household</label><input id="map-search" type="search" placeholder="Name, account, address, or barangay" value="${UI.escapeHTML(searchQuery)}"></div>
                <div class="field filter-field"><label for="map-barangay">Barangay</label><select id="map-barangay"><option value="">All barangays</option>${barangays.map((barangay) => `<option value="${UI.escapeHTML(barangay)}"${barangayFilter === barangay ? " selected" : ""}>${UI.escapeHTML(barangay)}</option>`).join("")}</select></div>
                <div class="field filter-field"><label for="map-status">Payment status</label><select id="map-status"><option value="">All statuses</option>${Object.entries(statusLabels).map(([key, label]) => `<option value="${key}"${statusFilter === key ? " selected" : ""}>${label}</option>`).join("")}</select></div>
                <div class="field filter-field"><label for="map-period">Billing period</label><select id="map-period"><option value="overall">Overall sample balances</option>${periods.map((period) => `<option value="${UI.escapeHTML(period)}"${periodFilter === period ? " selected" : ""}>${UI.escapeHTML(period)}</option>`).join("")}</select></div>
                <button class="btn btn-primary" type="button" data-action="apply-map-filters">Apply filters</button><button class="btn btn-secondary" type="button" data-action="reset-map-filters">Reset filters</button></form>
            <section class="surface"><div class="section-head"><div><h2>Household locations and billing status — Sulop, Davao del Sur</h2><p>Click a marker to review that sample consumer record. Status uses outstanding balance on the applicable bill.</p></div><span class="fine-print">${located.length} mapped · ${missing} without coordinates · ${visible.length} visible</span></div>
                <div class="surface-body"><div class="map-canvas" id="map-canvas" role="application" aria-label="OpenStreetMap household map"><div class="map-layer" id="map-layer">${markers}</div>
                    <div class="map-controls" aria-label="Map controls"><button type="button" data-map-zoom="1" aria-label="Zoom in">+</button><button type="button" data-map-zoom="-1" aria-label="Zoom out">−</button><button type="button" data-map-reset aria-label="Reset map to Sulop">⌂</button></div>
                    ${visible.length && located.length === 0 ? `<div class="map-empty"><strong>No verified coordinates available</strong><p>Household markers are intentionally omitted until valid coordinates are entered in consumer records. This prevents invented household locations.</p><a class="btn btn-primary" style="width:max-content;margin-top:10px" href="${linkPrefix()}pages/consumers.html">Add a location</a></div>` : ""}
                    ${visible.length === 0 ? `<div class="map-empty"><strong>No households match these filters</strong><p>Change the search, billing period, or payment status and apply filters again.</p></div>` : ""}
                    <div class="map-tile-error" id="map-tile-error" role="status" hidden></div>
                    <a class="map-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a></div>
                    <div class="map-legend"><span><i class="map-dot" style="background:#16804a"></i>Paid</span><span><i class="map-dot" style="background:#c53030"></i>Unpaid</span><span><i class="map-dot" style="background:#9b1c1c"></i>Overdue</span><span><i class="map-dot" style="background:#d69e00"></i>Payment pending</span><span><i class="map-dot" style="background:#718096"></i>No current bill / unknown</span></div></div>
                ${visible.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Consumer</th><th>Barangay</th><th>Balance</th><th>Bill status</th><th>Coordinates</th><th>Action</th></tr></thead><tbody>${visible.map((consumer) => `<tr><td>${UI.escapeHTML(consumer.name)}</td><td>${UI.escapeHTML(consumer.barangay || "—")}</td><td>${UI.peso(UI.accountBalance(consumer))}</td><td>${UI.badge(statusLabels[mapStatus(consumer)])}</td><td>${consumer.lat === null || consumer.lng === null ? "No coordinates" : `${Number(consumer.lat).toFixed(5)}, ${Number(consumer.lng).toFixed(5)}`}</td><td><button class="btn btn-secondary btn-small" data-action="view-consumer" data-id="${consumer.id}">Details</button></td></tr>`).join("")}</tbody></table></div>` : UI.emptyState("No matching households", "Try changing the map filters.")}</section>`;
    }

    function initializeMap() {
        const canvas = document.querySelector("#map-canvas");
        const layer = document.querySelector("#map-layer");
        if (!canvas || !layer) return;
        const mapState = { lat: 6.598, lng: 125.343, zoom: 13, tileBatch: 0 };
        const markers = Array.from(layer.querySelectorAll("[data-map-marker]"));
        if (markers.length) {
            mapState.lat = markers.reduce((sum, marker) => sum + Number(marker.dataset.lat), 0) / markers.length;
            mapState.lng = markers.reduce((sum, marker) => sum + Number(marker.dataset.lng), 0) / markers.length;
        }

        const worldPoint = (lat, lng, zoom) => {
            const scale = 256 * Math.pow(2, zoom);
            const safeLat = Math.max(-85.05112878, Math.min(85.05112878, lat));
            const sin = Math.sin(safeLat * Math.PI / 180);
            return {
                x: (lng + 180) / 360 * scale,
                y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale
            };
        };
        const coordinateAt = (point, zoom) => {
            const scale = 256 * Math.pow(2, zoom);
            const lng = point.x / scale * 360 - 180;
            const n = Math.PI - 2 * Math.PI * point.y / scale;
            const lat = 180 / Math.PI * Math.atan(Math.sinh(n));
            return { lat, lng };
        };

        function paint() {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            if (!width || !height) return;
            const center = worldPoint(mapState.lat, mapState.lng, mapState.zoom);
            const left = center.x - width / 2;
            const top = center.y - height / 2;
            const firstX = Math.floor(left / 256) - 1;
            const lastX = Math.floor((left + width) / 256) + 1;
            const firstY = Math.floor(top / 256) - 1;
            const lastY = Math.floor((top + height) / 256) + 1;
            const tileCount = Math.pow(2, mapState.zoom);
                const batch = ++mapState.tileBatch;
                const errorBox = document.querySelector("#map-tile-error");
                if (errorBox) errorBox.hidden = true;
            const tiles = [];
            for (let tileY = firstY; tileY <= lastY; tileY += 1) {
                if (tileY < 0 || tileY >= tileCount) continue;
                for (let tileX = firstX; tileX <= lastX; tileX += 1) {
                    const wrappedX = ((tileX % tileCount) + tileCount) % tileCount;
                    const leftPx = tileX * 256 - left;
                    const topPx = tileY * 256 - top;
                    tiles.push(`<img class="map-tile" alt="" draggable="false" loading="lazy" src="https://tile.openstreetmap.org/${mapState.zoom}/${wrappedX}/${tileY}.png" style="left:${leftPx}px;top:${topPx}px">`);
                }
            }
            markers.forEach((marker) => {
                const point = worldPoint(Number(marker.dataset.lat), Number(marker.dataset.lng), mapState.zoom);
                marker.style.left = `${point.x - left}px`;
                marker.style.top = `${point.y - top}px`;
            });
            layer.innerHTML = tiles.join("");
            layer.style.width = `${width}px`;
            layer.style.height = `${height}px`;
            markers.forEach((marker) => layer.append(marker));
            layer.querySelectorAll(".map-tile").forEach((tile) => {
                tile.addEventListener("error", () => {
                    const status = document.querySelector("#map-tile-error");
                    if (status) {
                        status.hidden = false;
                        status.textContent = "Map tiles could not be loaded. Check your internet connection; location records remain available below.";
                    }
                }, { once: true });
                tile.addEventListener("load", () => {
                    if (tile.naturalWidth > 0) {
                        const status = document.querySelector("#map-tile-error");
                        if (status) status.hidden = true;
                    }
                }, { once: true });
            });
            window.setTimeout(() => {
                if (batch !== mapState.tileBatch) return;
                const tileImages = Array.from(layer.querySelectorAll(".map-tile"));
                if (tileImages.length && !tileImages.some((tile) => tile.complete && tile.naturalWidth > 0)) {
                    const status = document.querySelector("#map-tile-error");
                    if (status) {
                        status.hidden = false;
                        status.textContent = "Map tiles could not be loaded. Check your internet connection; location records remain available below.";
                    }
                }
            }, 5000);
        }

        let dragStart = null;
        canvas.addEventListener("pointerdown", (event) => {
            if (event.target.closest("button,a")) return;
            dragStart = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY };
            canvas.setPointerCapture(event.pointerId);
        });
        canvas.addEventListener("pointermove", (event) => {
            if (!dragStart) return;
            const dx = event.clientX - dragStart.x;
            const dy = event.clientY - dragStart.y;
            dragStart.lastX = event.clientX;
            dragStart.lastY = event.clientY;
            layer.style.transform = `translate(${dx}px,${dy}px)`;
        });
        const finishDrag = () => {
            if (!dragStart) return;
            const dx = dragStart.lastX - dragStart.x;
            const dy = dragStart.lastY - dragStart.y;
            const center = worldPoint(mapState.lat, mapState.lng, mapState.zoom);
            const moved = coordinateAt({ x: center.x - dx, y: center.y - dy }, mapState.zoom);
            mapState.lat = moved.lat;
            mapState.lng = moved.lng;
            dragStart = null;
            layer.style.transform = "";
            paint();
        };
        canvas.addEventListener("pointerup", finishDrag);
        canvas.addEventListener("pointercancel", finishDrag);
        canvas.addEventListener("click", (event) => {
            if (event.target.closest("[data-map-zoom]")) {
                mapState.zoom = Math.max(4, Math.min(19, mapState.zoom + Number(event.target.closest("[data-map-zoom]").dataset.mapZoom)));
                paint();
            }
            if (event.target.closest("[data-map-reset]")) {
                mapState.lat = 6.598;
                mapState.lng = 125.343;
                mapState.zoom = 13;
                paint();
            }
        });
        if (window.waterMapResizeHandler) window.removeEventListener("resize", window.waterMapResizeHandler);
        window.waterMapResizeHandler = paint;
        window.addEventListener("resize", paint);
        paint();
    }

    function renderReports() {
        const payments = window.WaterStore.get("payments");
        const consumers = window.WaterStore.get("consumers");
        const approved = payments.filter((item) => item.status === "APPROVED");
        const collected = approved.reduce((sum, item) => sum + Number(item.amount), 0);
        const billed = consumers.reduce((sum, item) => sum + Number(item.amount || 0), 0);
        const outstanding = consumers.reduce((sum, item) => sum + UI.accountBalance(item), 0);
        return `${pageIntro("A compact reporting view based on the LocalStorage demo dataset.", `<div class="action-row"><button class="btn btn-secondary" data-action="print-report">Print</button><button class="btn btn-primary" data-action="export-report">Download CSV</button></div>`)}
            <div class="demo-banner"><strong>Metric definitions:</strong> “Collected” includes only demo payments marked verified; “Outstanding” is current bill amount minus recorded paid amount. The results are not official financial reports.</div>
            <form class="toolbar" id="report-filters"><div class="field filter-field"><label for="report-start">Start date</label><input type="date" id="report-start" name="start"></div><div class="field filter-field"><label for="report-end">End date</label><input type="date" id="report-end" name="end"></div>
                <div class="field filter-field"><label for="report-status">Bill status</label><select id="report-status" name="status"><option value="">All statuses</option>${["Paid", "Unpaid", "Partially Paid", "Overdue"].map((item) => `<option>${item}</option>`).join("")}</select></div><button type="button" class="btn btn-primary" data-action="apply-report">Apply filters</button></form>
            <section class="summary-grid">${summaryCard("Verified payments", approved.length, "Sample transactions", "#176b4d", "✓")}${summaryCard("Collected", UI.peso(collected), "Verified demo amounts", "#d4a72c", "₱")}${summaryCard("Bills issued", consumers.filter((item) => Number(item.amount) > 0).length, "Current local records", "#176b4d", "▤")}${summaryCard("Billed amount", UI.peso(billed), "Current demo bill totals", "#66736d", "₱")}${summaryCard("Outstanding amount", UI.peso(outstanding), "Current demo balances", "#b83232", "₱")}${summaryCard("Pending payments", payments.filter((item) => item.status === "PENDING").length, "Not included in collected", "#d4a72c", "◷")}</section>
            <section class="content-grid two"><div class="surface"><div class="section-head"><div><h2>Collections by method</h2><p>Verified transactions only.</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Method</th><th>Transactions</th><th>Collected</th></tr></thead><tbody>${[...new Set(approved.map((item) => item.method))].map((method) => {
                const group = approved.filter((item) => item.method === method);
                return `<tr><td>${UI.escapeHTML(method)}</td><td>${group.length}</td><td>${UI.peso(group.reduce((sum, item) => sum + Number(item.amount), 0))}</td></tr>`;
            }).join("") || `<tr><td colspan="3">${UI.emptyState("No verified collections", "Approve a demo transaction to include it here.")}</td></tr>`}</tbody></table></div></div>
                <div class="surface"><div class="section-head"><div><h2>Bills by status</h2><p>Outstanding balance and due date determine status.</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Status</th><th>Accounts</th><th>Outstanding</th></tr></thead><tbody>${["Paid", "Unpaid", "Partially Paid", "Overdue", "No current bill"].map((status) => {
                    const group = consumers.filter((consumer) => UI.billStatus(consumer) === status);
                    return `<tr><td>${UI.badge(status)}</td><td>${group.length}</td><td>${UI.peso(group.reduce((sum, consumer) => sum + UI.accountBalance(consumer), 0))}</td></tr>`;
                }).join("")}</tbody></table></div></div></section>
            <section class="surface" style="margin-top:20px"><div class="section-head"><div><h2>Consumer report</h2><p id="report-range-label">Showing all sample billing records.</p></div></div>
                <div class="table-wrap"><table class="data-table"><thead><tr><th>Consumer</th><th>Account</th><th>Classification</th><th>Period</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Status</th></tr></thead><tbody id="report-table-body">${consumers.map((consumer) => `<tr data-report-date="${UI.escapeHTML(consumer.dueDate || "")}" data-report-status="${UI.escapeHTML(UI.billStatus(consumer))}"><td>${UI.escapeHTML(consumer.name)}</td><td>${UI.escapeHTML(consumer.account)}</td><td>${UI.escapeHTML(consumer.classification)}</td><td>${UI.escapeHTML(consumer.period)}</td><td>${UI.peso(consumer.amount)}</td><td>${UI.peso(consumer.paid)}</td><td>${UI.peso(UI.accountBalance(consumer))}</td><td>${UI.badge(UI.billStatus(consumer))}</td></tr>`).join("")}</tbody></table></div></section>`;
    }

    function renderGeneric() {
        const tableViews = {
            "water-accounts": ["Water accounts", "Consumer accounts and service addresses", `<div class="table-wrap"><table class="data-table"><thead><tr><th>Account</th><th>Consumer</th><th>Address</th><th>Service status</th><th>Bill status</th></tr></thead><tbody>${window.WaterStore.get("consumers").map((consumer) => `<tr><td>${UI.escapeHTML(consumer.account)}</td><td>${UI.escapeHTML(consumer.name)}</td><td>${UI.escapeHTML(consumer.address || "—")}</td><td>${UI.badge(consumer.status)}</td><td>${UI.badge(UI.billStatus(consumer))}</td></tr>`).join("")}</tbody></table></div>`],
            "meters": ["Meter inventory", "Meter inventory and reading history", UI.emptyState("No meter records in this demo", "Meter serial numbers and reading history are not included in the local sample data.")],
            "rates": ["Water rates", "Current rate schedule", UI.emptyState("No rate schedule loaded", "The static mirror does not import the Laravel water-rate configuration.")],
            "service-requests": ["Service requests", "Recent consumer service tickets", UI.emptyState("No service request records", "Service request workflows and attachments require the Laravel backend and are not persisted by this mirror.")],
            "announcements": ["Announcements", "Utility-wide notices and service advisories", UI.emptyState("No announcement records", "The static mirror does not import live Laravel announcements.")],
            "consumer-verification": ["Consumer verification", "Pending applications from the local demo records", (() => {
                const pending = window.WaterStore.get("consumers").filter((consumer) => consumer.registration === "Pending");
                return pending.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Applicant</th><th>Account</th><th>Barangay</th><th>Status</th></tr></thead><tbody>${pending.map((consumer) => `<tr><td>${UI.escapeHTML(consumer.name)}</td><td>${UI.escapeHTML(consumer.account)}</td><td>${UI.escapeHTML(consumer.barangay)}</td><td>${UI.badge(consumer.registration)}</td></tr>`).join("")}</tbody></table></div>` : UI.emptyState("No pending registrations", "Local consumer records marked Pending would appear here.");
            })()]
        };
        if (pageKey === "receipts") {
            const records = window.WaterStore.get("payments").filter((payment) => payment.status === "APPROVED");
            const body = records.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Receipt</th><th>Consumer</th><th>Amount</th><th>Verified</th><th>Status</th></tr></thead><tbody>${records.map((payment) => `<tr><td>${UI.escapeHTML(`DEMO-RCPT-${payment.id}`)}</td><td>${UI.escapeHTML(consumerById(payment.consumerId)?.name || "—")}</td><td>${UI.peso(payment.amount)}</td><td>${UI.date(payment.reviewedAt || payment.createdAt)}</td><td>${UI.badge("Verified demo")}</td></tr>`).join("")}</tbody></table></div>` : UI.emptyState("No verified demo receipts", "Only demo payments explicitly marked verified appear here.");
            return `${pageIntro("Receipt references are generated only for payments marked verified in this browser.", "")}<div class="demo-banner"><strong>Not an official receipt:</strong> generated references are for interface demonstration and are not tax or payment documents.</div><section class="surface"><div class="section-head"><div><h2>Payment Receipts</h2><p>Receipt data is derived from the local payment ledger.</p></div></div>${body}</section>`;
        }
        if (pageKey === "audit-logs") {
            const rows = window.WaterStore.get("audit");
            return `${pageIntro("Recent changes made in this browser demo only.", "")}<section class="surface"><div class="section-head"><div><h2>Audit events</h2><p>Passwords, credentials, and payment details are not recorded here.</p></div></div>${rows.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Action</th><th>Details</th><th>Time</th></tr></thead><tbody>${rows.map((entry) => `<tr><td>${UI.escapeHTML(entry.action)}</td><td>${UI.escapeHTML(entry.detail)}</td><td>${UI.date(entry.createdAt)}</td></tr>`).join("")}</tbody></table></div>` : UI.emptyState("No demo activity", "Actions taken in the mirror will be logged here.")}</section>`;
        }
        const [title, description, body] = tableViews[pageKey] || ["Workspace", "This static mirror includes a view-only placeholder for this Laravel module.", UI.emptyState("View-only demo section", "The Laravel workflow depends on backend authorization and database services not included in this static mirror.")];
        const tools = pageKey === "water-accounts" ? `<a class="btn btn-secondary" href="${linkPrefix()}pages/consumers.html">Manage consumers</a>` : pageKey === "consumer-verification" ? `<a class="btn btn-secondary" href="${linkPrefix()}pages/consumers.html">Consumer records</a>` : "";
        return `${pageIntro(description, tools)}<section class="surface"><div class="section-head"><div><h2>${title}</h2><p>Standalone mirror data only.</p></div></div>${body}</section>`;
    }

    function renderCurrentPage() {
        const container = document.querySelector("#page-content");
        if (!container) return;
        const views = {
            dashboard: () => window.WaterDashboard.render(),
            users: renderUsers,
            consumers: renderConsumers,
            payments: () => renderPayments(false, false),
            "payment-history": () => renderPayments(true, false),
            "payment-verification": () => renderPayments(false, true),
            bills: renderBills,
            notifications: renderNotifications,
            settings: renderSettings,
            trash: renderTrash,
            "household-map": renderMap,
            reports: renderReports
        };
        container.innerHTML = (views[pageKey] || renderGeneric)();
        if (pageKey === "consumers") fillConsumerTable();
        if (["payments", "payment-history"].includes(pageKey)) fillPayments(pageKey === "payment-history");
        if (pageKey === "bills") fillBills();
        if (pageKey === "reports") applyReportFilters(false);
        if (pageKey === "household-map") initializeMap();
    }

    function summaryCard(label, value, helper, tone, icon) {
        return `<article class="summary-card"><div class="summary-card-top"><span class="summary-icon" style="color:${tone};background:${tone}18">${icon}</span><span class="summary-label">${label}</span></div><p class="summary-value">${value}</p><p class="summary-help">${helper}</p></article>`;
    }

    function showModal(title, content, wide) {
        const root = document.querySelector("#modal-root");
        root.innerHTML = `<dialog class="modal${wide ? " modal-wide" : ""}" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">${UI.escapeHTML(title)}</h2><button class="modal-close" type="button" aria-label="Close dialog" data-action="close-modal">×</button></div>${content}</dialog>`;
        const dialog = root.querySelector("dialog");
        dialog.showModal();
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) dialog.close();
        });
        dialog.addEventListener("close", () => { root.innerHTML = ""; });
    }

    function userForm(user) {
        const editing = Boolean(user);
        showModal(editing ? "Edit staff account" : "Create staff account", `<form id="user-form" class="modal-content" data-id="${user?.id || ""}">
            <div class="field"><label for="user-name">Full name</label><input id="user-name" name="name" required maxlength="120" value="${UI.escapeHTML(user?.name || "")}"></div>
            <div class="field"><label for="user-email">Email</label><input id="user-email" name="email" type="email" required maxlength="160" value="${UI.escapeHTML(user?.email || "")}"></div>
            <div class="field"><label for="user-role">Role label</label><select id="user-role" name="role"><option${user?.role === "Water Staff" ? " selected" : ""}>Water Staff</option><option${user?.role === "Super Admin" ? " selected" : ""}>Super Admin</option></select></div>
            <p class="fine-print">This demo form creates a local display record only. Do not enter or store a real password here.</p>
            <div class="modal-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">${editing ? "Save changes" : "Create demo account"}</button></div></form>`);
    }

    function consumerForm(consumer) {
        const editing = Boolean(consumer);
        showModal(editing ? "Edit consumer record" : "Add consumer record", `<form id="consumer-form" class="modal-content" data-id="${consumer?.id || ""}">
            <div class="field-row"><div class="field"><label for="consumer-name">Consumer / organization</label><input id="consumer-name" name="name" required maxlength="150" value="${UI.escapeHTML(consumer?.name || "")}"></div><div class="field"><label for="consumer-account">Water account number</label><input id="consumer-account" name="account" required maxlength="80" value="${UI.escapeHTML(consumer?.account || "")}"></div></div>
            <div class="field-row"><div class="field"><label for="consumer-email">Email</label><input id="consumer-email" name="email" type="email" maxlength="160" value="${UI.escapeHTML(consumer?.email || "")}"></div><div class="field"><label for="consumer-phone">Contact number</label><input id="consumer-phone" name="phone" maxlength="50" value="${UI.escapeHTML(consumer?.phone || "")}"></div></div>
            <div class="field-row"><div class="field"><label for="consumer-barangay">Barangay / service area</label><input id="consumer-barangay" name="barangay" maxlength="100" value="${UI.escapeHTML(consumer?.barangay || "")}"></div><div class="field"><label for="consumer-classification">Service classification</label><select id="consumer-classification" name="classification">${["Residential", "Commercial", "Institutional", "Industrial"].map((item) => `<option${consumer?.classification === item ? " selected" : ""}>${item}</option>`).join("")}</select></div></div>
            <div class="field"><label for="consumer-address">Service address</label><input id="consumer-address" name="address" maxlength="240" value="${UI.escapeHTML(consumer?.address || "")}"></div>
            <div class="field-row"><div class="field"><label for="consumer-status">Account status</label><select id="consumer-status" name="status">${["Active", "Inactive", "Suspended", "Closed"].map((item) => `<option${consumer?.status === item ? " selected" : ""}>${item}</option>`).join("")}</select></div><div class="field"><label for="consumer-period">Current billing period</label><input id="consumer-period" name="period" maxlength="80" value="${UI.escapeHTML(consumer?.period || "")}" placeholder="e.g. November 2026"></div></div>
            <div class="field-row"><div class="field"><label for="consumer-amount">Current bill amount (PHP)</label><input id="consumer-amount" name="amount" type="number" min="0" step="0.01" value="${Number(consumer?.amount || 0)}"></div><div class="field"><label for="consumer-paid">Paid to date (PHP)</label><input id="consumer-paid" name="paid" type="number" min="0" step="0.01" value="${Number(consumer?.paid || 0)}"></div></div>
            <div class="field-row"><div class="field"><label for="consumer-due-date">Payment due date</label><input id="consumer-due-date" name="dueDate" type="date" value="${UI.escapeHTML(consumer?.dueDate || "")}"></div><div></div></div>
            <div><p class="field-label">Optional GPS location</p><p class="fine-print">Leave both coordinates blank if the location is unknown. A map marker is shown only when valid coordinates are provided.</p></div>
            <div class="field-row"><div class="field"><label for="consumer-lat">Latitude</label><input id="consumer-lat" name="lat" type="number" min="-90" max="90" step="any" value="${consumer?.lat ?? ""}" placeholder="e.g. 6.59"></div><div class="field"><label for="consumer-lng">Longitude</label><input id="consumer-lng" name="lng" type="number" min="-180" max="180" step="any" value="${consumer?.lng ?? ""}" placeholder="e.g. 125.34"></div></div>
            <p id="consumer-form-error" class="form-error" role="alert"></p>
            <div class="modal-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">${editing ? "Save changes" : "Add demo consumer"}</button></div></form>`, true);
    }

    function paymentForm() {
        const consumers = window.WaterStore.get("consumers").filter((consumer) => UI.accountBalance(consumer) > 0);
        const options = consumers.map((consumer) => `<option value="${consumer.id}">${UI.escapeHTML(consumer.account)} — ${UI.escapeHTML(consumer.name)} (due ${UI.peso(UI.accountBalance(consumer))})</option>`).join("");
        showModal("Record demo payment", `<form id="payment-form" class="modal-content">
            <div class="demo-banner" style="margin:0"><strong>Simulation only:</strong> selecting GCash does not open a wallet or transfer funds. This form creates a pending sample transaction.</div>
            ${consumers.length ? `<div class="field"><label for="payment-consumer">Consumer account</label><select id="payment-consumer" name="consumerId" required>${options}</select></div>
            <div class="field"><label for="payment-amount">Amount (PHP)</label><input id="payment-amount" name="amount" type="number" min="0.01" step="0.01" required></div>
            <div class="field"><label for="payment-method">Reported payment method</label><select id="payment-method" name="method"><option>GCash (demo only)</option><option>Cash (demo)</option><option>Bank transfer (demo)</option></select></div>
            <div class="field"><label for="payment-proof">Proof-of-payment image preview (optional)</label><input id="payment-proof" name="proof" type="file" accept="image/*,application/pdf"><img class="file-preview" id="payment-preview" alt="Selected proof preview"><span class="fine-print">Only the chosen file name is retained; file data is not uploaded.</span></div>
            <p class="form-error" id="payment-form-error" role="alert"></p>` : UI.emptyState("No outstanding demo bills", "Add a consumer record with an outstanding balance first.")}
            <div class="modal-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">Cancel</button>${consumers.length ? `<button class="btn btn-primary" type="submit">Create pending demo payment</button>` : ""}</div></form>`);
    }

    function viewConsumer(id) {
        const consumer = consumerById(id);
        if (!consumer) return UI.toast("Consumer record not found.", "error");
        const status = UI.billStatus(consumer);
        showModal("Consumer details", `<div class="modal-content">
            <dl class="detail-list"><div><dt>Account number</dt><dd>${UI.escapeHTML(consumer.account)}</dd></div><div><dt>Consumer</dt><dd>${UI.escapeHTML(consumer.name)}</dd></div>
            <div><dt>Email / contact</dt><dd>${UI.escapeHTML(consumer.email || "—")}<br>${UI.escapeHTML(consumer.phone || "—")}</dd></div><div><dt>Classification</dt><dd>${UI.escapeHTML(consumer.classification)}</dd></div>
            <div><dt>Service address</dt><dd>${UI.escapeHTML(consumer.address || "—")}</dd></div><div><dt>Barangay</dt><dd>${UI.escapeHTML(consumer.barangay || "—")}</dd></div>
            <div><dt>Registration</dt><dd>${UI.escapeHTML(consumer.registration)}</dd></div><div><dt>Account status</dt><dd>${UI.escapeHTML(consumer.status)}</dd></div>
            <div><dt>Current bill</dt><dd>${UI.escapeHTML(consumer.period)} · ${UI.peso(consumer.amount)}</dd></div><div><dt>Paid / outstanding</dt><dd>${UI.peso(consumer.paid)} / ${UI.peso(UI.accountBalance(consumer))}</dd></div>
            <div><dt>Payment deadline</dt><dd>${UI.date(consumer.dueDate)}</dd></div><div><dt>Bill payment status</dt><dd>${UI.escapeHTML(status)}</dd></div>
            <div><dt>Location</dt><dd>${consumer.lat === null || consumer.lng === null ? "No coordinates recorded" : `${Number(consumer.lat).toFixed(5)}, ${Number(consumer.lng).toFixed(5)}`}</dd></div></dl>
            <p class="fine-print">Household QR codes use protected Laravel-issued references and are not generated by this standalone local-data mirror.</p>
            <div class="modal-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">Close</button><button class="btn btn-primary" type="button" data-action="edit-consumer" data-id="${consumer.id}">Edit record</button></div></div>`);
    }

    function applyReportFilters(showMessage) {
        const body = document.querySelector("#report-table-body");
        if (!body) return;
        const start = document.querySelector("#report-start")?.value || "";
        const end = document.querySelector("#report-end")?.value || "";
        const status = document.querySelector("#report-status")?.value || "";
        let visible = 0;
        body.querySelectorAll("tr").forEach((row) => {
            const rowDate = row.dataset.reportDate;
            const keep = (!start || (rowDate && rowDate >= start)) && (!end || (rowDate && rowDate <= end)) && (!status || row.dataset.reportStatus === status);
            row.hidden = !keep;
            if (keep) visible += 1;
        });
        const label = document.querySelector("#report-range-label");
        if (label) label.textContent = `${visible} matching sample bill record(s)${start || end ? ` · ${start || "any date"} to ${end || "any date"}` : ""}.`;
        if (showMessage) UI.toast(`Showing ${visible} matching report record(s).`);
    }

    function filteredReportRows() {
        const rows = [["Consumer", "Account", "Classification", "Billing period", "Bill amount PHP", "Paid PHP", "Outstanding PHP", "Status"]];
        document.querySelectorAll("#report-table-body tr:not([hidden])").forEach((row) => {
            rows.push(Array.from(row.cells).map((cell) => cell.textContent.trim()));
        });
        return rows;
    }

    function paymentDetails(payment) {
        const consumer = consumerById(payment.consumerId);
        showModal("Payment details", `<div class="modal-content"><dl class="detail-list">
            <div><dt>Transaction reference</dt><dd>${UI.escapeHTML(payment.reference)}</dd></div><div><dt>Consumer</dt><dd>${UI.escapeHTML(consumer?.name || "—")}</dd></div>
            <div><dt>Amount</dt><dd>${UI.peso(payment.amount)}</dd></div><div><dt>Reported method</dt><dd>${UI.escapeHTML(payment.method)}</dd></div>
            <div><dt>Transaction status</dt><dd>${UI.escapeHTML(UI.paymentStatusLabel(payment.status))}</dd></div><div><dt>Submitted</dt><dd>${UI.date(payment.createdAt)}</dd></div>
            <div><dt>Proof file</dt><dd>${UI.escapeHTML(payment.proofName || "No file selected")}</dd></div><div><dt>Bill status</dt><dd>${UI.escapeHTML(consumer ? UI.billStatus(consumer) : "Unavailable")}</dd></div>
        </dl><p class="fine-print">This is a local simulation. A status marked verified here is not evidence that funds were transferred.</p>
        <div class="modal-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">Close</button></div></div>`);
    }

    function runAction(action, button, event) {
        const id = button.dataset.id;
        switch (action) {
            case "new-user": userForm(); break;
            case "edit-user": userForm(window.WaterStore.get("users").find((item) => item.id === id)); break;
            case "toggle-user":
                if (window.confirm("Change this demo account's active status?")) {
                    window.WaterStore.toggleUser(id);
                    UI.toast("Staff account status updated.");
                    renderCurrentPage();
                }
                break;
            case "new-consumer": consumerForm(); break;
            case "edit-consumer": {
                const consumer = consumerById(id);
                if (consumer) {
                    document.querySelector("#modal-root dialog")?.close();
                    consumerForm(consumer);
                }
                else UI.toast("Consumer record not found.", "error");
                break;
            }
            case "view-consumer": viewConsumer(id); break;
            case "trash-record":
                if (window.confirm("Move this record to Trash? It can be restored later.")) {
                    window.WaterStore.softDelete(button.dataset.type, id);
                    UI.toast("Record moved to Trash.");
                    renderCurrentPage();
                }
                break;
            case "restore-record":
                try {
                    window.WaterStore.restoreTrash(id);
                    UI.toast("Record restored.");
                    renderCurrentPage();
                } catch (error) { UI.toast(error.message, "error"); }
                break;
            case "new-payment": paymentForm(); break;
            case "approve-payment":
                if (window.confirm("Mark this demo transaction as verified? No real funds are checked or transferred.")) {
                    try {
                        window.WaterStore.decidePayment(id, "APPROVED");
                        UI.toast("Demo transaction marked verified; local bill balance updated.");
                        renderCurrentPage();
                    } catch (error) { UI.toast(error.message, "error"); }
                }
                break;
            case "reject-payment":
                if (window.confirm("Reject this demo transaction? The bill balance will not be changed.")) {
                    try {
                        window.WaterStore.decidePayment(id, "REJECTED");
                        UI.toast("Demo transaction rejected; bill balance unchanged.");
                        renderCurrentPage();
                    } catch (error) { UI.toast(error.message, "error"); }
                }
                break;
            case "payment-details": {
                const payment = window.WaterStore.get("payments").find((item) => item.id === id);
                if (payment) paymentDetails(payment);
                break;
            }
            case "proof-info": UI.toast(`Selected proof file: ${button.dataset.name || "unknown file"}. File previews are not retained after the dialog closes.`); break;
            case "toggle-notification":
                window.WaterStore.markNotification(id);
                UI.toast("Notification status updated.");
                renderCurrentPage();
                break;
            case "mark-all-read":
                window.WaterStore.get("notifications").filter((item) => item.status === "unread").forEach((item) => { item.status = "read"; });
                UI.recordAudit("Notifications marked read", "Marked all local demo alerts as read.");
                UI.toast("All notifications marked read.");
                renderCurrentPage();
                break;
            case "clear-consumer-filters":
                document.querySelector("#consumer-search").value = "";
                document.querySelector("#consumer-classification").value = "";
                document.querySelector("#consumer-status").value = "";
                fillConsumerTable();
                break;
            case "classification":
                document.querySelector("#consumer-classification").value = button.dataset.classification;
                fillConsumerTable();
                break;
            case "print-report": window.print(); break;
            case "export-report": UI.csvDownload("sulop-waterconnect-demo-report.csv", filteredReportRows()); break;
            case "apply-report": applyReportFilters(true); break;
            case "apply-map-filters":
                renderCurrentPage();
                break;
            case "reset-map-filters":
                document.querySelector("#map-search").value = "";
                document.querySelector("#map-barangay").value = "";
                document.querySelector("#map-status").value = "";
                document.querySelector("#map-period").value = "overall";
                renderCurrentPage();
                break;
            case "reset-demo":
                if (window.confirm("Reset this browser's local mirror records to the original sample data? This cannot be undone.")) {
                    window.WaterStore.resetDemoData();
                    UI.toast("Local demo data reset.");
                    renderCurrentPage();
                }
                break;
            case "close-modal": button.closest("dialog")?.close(); break;
            case "demo-logout":
                event.preventDefault();
                window.sessionStorage.removeItem(AUTH_KEY);
                window.location.assign(`${location.pathname.toLowerCase().includes("/pages/") ? "../" : ""}index.html`);
                break;
            default: break;
        }
    }

    document.addEventListener("click", (event) => {
        const button = event.target.closest("[data-action],[data-demo-logout]");
        if (!button) return;
        const action = button.dataset.action || "demo-logout";
        if (["new-user", "edit-user", "new-consumer", "edit-consumer", "payment-details"].includes(action)) event.preventDefault();
        runAction(action, button, event);
    });

    document.addEventListener("submit", (event) => {
        const form = event.target;
        if (form.id === "user-form") {
            event.preventDefault();
            const values = Object.fromEntries(new FormData(form).entries());
            try {
                if (form.dataset.id) window.WaterStore.updateUser(form.dataset.id, values);
                else window.WaterStore.createUser(values);
                form.closest("dialog").close();
                UI.toast(form.dataset.id ? "Staff record updated." : "Staff account added.");
                renderCurrentPage();
            } catch (error) { UI.toast(error.message, "error"); }
        }
        if (form.id === "consumer-form") {
            event.preventDefault();
            const values = Object.fromEntries(new FormData(form).entries());
            try {
                if (form.dataset.id) window.WaterStore.updateConsumer(form.dataset.id, values);
                else window.WaterStore.createConsumer(values);
                form.closest("dialog").close();
                UI.toast(form.dataset.id ? "Consumer record updated." : "Consumer record added.");
                renderCurrentPage();
            } catch (error) {
                const errorBox = document.querySelector("#consumer-form-error");
                if (errorBox) errorBox.textContent = error.message;
                else UI.toast(error.message, "error");
            }
        }
        if (form.id === "payment-form") {
            event.preventDefault();
            const formData = new FormData(form);
            const file = formData.get("proof");
            try {
                window.WaterStore.createPayment({
                    consumerId: formData.get("consumerId"),
                    amount: formData.get("amount"),
                    method: formData.get("method"),
                    proofName: file && file.name ? file.name : ""
                });
                form.closest("dialog").close();
                UI.toast("Pending demo payment recorded. No payment was made.");
                renderCurrentPage();
            } catch (error) {
                const errorBox = document.querySelector("#payment-form-error");
                if (errorBox) errorBox.textContent = error.message;
                else UI.toast(error.message, "error");
            }
        }
        if (form.id === "settings-form") {
            event.preventDefault();
            const data = new FormData(form);
            const profile = { name: data.get("name").trim(), email: data.get("email").trim(), role: data.get("role") };
            const preferences = {
                defaultPeriod: data.get("defaultPeriod"),
                emailNotifications: data.has("emailNotifications"),
                compactTables: data.has("compactTables")
            };
            try {
                window.WaterStore.saveSettings(profile, preferences);
                UI.toast("Profile display and preferences saved to this browser.");
                renderApp();
            } catch (error) { UI.toast(error.message, "error"); }
        }
    });

    document.addEventListener("input", (event) => {
        const target = event.target;
        if (target.matches("[data-live-search]")) {
            if (pageKey === "consumers") fillConsumerTable();
            if (["payments", "payment-history"].includes(pageKey)) fillPayments(pageKey === "payment-history");
            if (pageKey === "bills") fillBills();
            if (pageKey === "users") {
                document.querySelector("#users-table").innerHTML = userRows();
            }
        }
        if (target.id === "payment-proof") {
            const preview = document.querySelector("#payment-preview");
            const file = target.files?.[0];
            if (file && file.type.startsWith("image/")) {
                preview.src = URL.createObjectURL(file);
                preview.classList.add("visible");
            } else if (preview) {
                preview.removeAttribute("src");
                preview.classList.remove("visible");
            }
        }
    });

    document.addEventListener("change", (event) => {
        const target = event.target;
        if (target.matches("[data-live-filter]")) {
            if (pageKey === "consumers") fillConsumerTable();
            if (["payments", "payment-history"].includes(pageKey)) fillPayments(pageKey === "payment-history");
            if (pageKey === "bills") fillBills();
            if (pageKey === "users") document.querySelector("#users-table").innerHTML = userRows();
        }
    });

    function renderApp() {
        document.querySelector("#app").outerHTML = `<div id="app">${shell()}</div>`;
        window.WaterNavigation.mount();
        renderCurrentPage();
    }

    function initialize() {
        if (window.sessionStorage.getItem(AUTH_KEY) !== "super-admin") {
            const loginPage = location.pathname.toLowerCase().includes("/pages/") ? "../index.html" : "index.html";
            window.location.replace(loginPage);
            return;
        }
        try {
            renderApp();
            window.addEventListener("waterdatachange", () => {
                window.WaterNavigation.mount();
                    const unread = window.WaterStore.get("notifications").filter((item) => item.status === "unread").length;
                    const notificationLink = document.querySelector(".topbar-actions > a.icon-button");
                    if (notificationLink) {
                        notificationLink.setAttribute("aria-label", `Notifications${unread ? `, ${unread} unread` : ""}`);
                        notificationLink.title = "Notifications";
                        notificationLink.querySelector(".notification-count")?.remove();
                        if (unread) notificationLink.insertAdjacentHTML("beforeend", `<span class="notification-count">${unread}</span>`);
                    }
                if (pageKey !== "settings") renderCurrentPage();
            });
        } catch (error) {
            document.querySelector("#app").innerHTML = `<main class="surface surface-body" role="alert"><h1>Local demo storage could not be opened</h1><p>${UI.escapeHTML(error.message)}</p><p>Enable browser LocalStorage or clear the mirror's local site data and reload.</p></main>`;
        }
    }

    initialize();
}());

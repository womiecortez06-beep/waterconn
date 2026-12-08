(function () {
    "use strict";

    const { escapeHTML, peso, date, badge, accountBalance, billStatus } = window.WaterUI;

    function summaryCard(label, value, helper, tone, icon) {
        return `<article class="summary-card"><div class="summary-card-top"><span class="summary-icon" style="color:${tone};background:${tone}18">${icon}</span><span class="summary-label">${label}</span></div><p class="summary-value">${value}</p><p class="summary-help">${helper}</p></article>`;
    }

    function classificationChart(consumers) {
        const categories = ["Residential", "Commercial", "Institutional", "Industrial"];
        const totals = categories.map((classification) => {
            const records = consumers.filter((consumer) => consumer.classification === classification);
            return {
                name: classification,
                billed: records.reduce((sum, consumer) => sum + Number(consumer.amount || 0), 0),
                collected: records.reduce((sum, consumer) => sum + Number(consumer.paid || 0), 0)
            };
        });
        const max = Math.max(1, ...totals.map((entry) => entry.billed));
        const chartWidth = 580;
        const chartHeight = 210;
        const baseY = 165;
        const plotHeight = 130;
        const barGroup = chartWidth / totals.length;
        const bars = totals.map((entry, index) => {
            const x = 54 + index * barGroup;
            const billedHeight = Math.max(1, entry.billed / max * plotHeight);
            const collectedHeight = Math.max(1, entry.collected / max * plotHeight);
            return `<rect x="${x + 24}" y="${baseY - billedHeight}" width="28" height="${billedHeight}" rx="4" fill="#d4a72c" opacity=".8"><title>${entry.name} billed ${peso(entry.billed)}</title></rect>
                <rect x="${x + 57}" y="${baseY - collectedHeight}" width="28" height="${collectedHeight}" rx="4" fill="#176b4d"><title>${entry.name} collected ${peso(entry.collected)}</title></rect>
                <text x="${x + 58}" y="190" text-anchor="middle" class="chart-label">${entry.name}</text>`;
        }).join("");
        const grid = [0, 1, 2, 3].map((step) => {
            const y = baseY - step * (plotHeight / 3);
            return `<line x1="38" y1="${y}" x2="568" y2="${y}" class="chart-grid"/><text x="30" y="${y + 3}" text-anchor="end" class="chart-label">${Math.round(max * step / 3)}</text>`;
        }).join("");
        return `<div class="chart"><svg viewBox="0 0 ${chartWidth} ${chartHeight}" role="img" aria-label="Billed and collected amounts grouped by consumer classification">${grid}${bars}</svg>
            <div class="chart-legend"><span class="chart-key"><i style="background:#d4a72c"></i>Billed</span><span class="chart-key"><i style="background:#176b4d"></i>Paid to date</span></div></div>`;
    }

    function renderDashboard() {
        const state = window.WaterStore.all();
        const consumers = state.consumers;
        const payments = state.payments;
        const totalOutstanding = consumers.reduce((sum, consumer) => sum + accountBalance(consumer), 0);
        const verified = payments.filter((payment) => payment.status === "APPROVED");
        const verifiedAmount = verified.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
        const pending = payments.filter((payment) => payment.status === "PENDING");
        const overdue = consumers.filter((consumer) => billStatus(consumer) === "Overdue");
        const openServiceRequests = 0;
        const recentPayments = payments.slice(0, 5);
        const recentNotifications = state.notifications.slice(0, 4);
        const role = state.profile.role || "Super Admin";
        const user = state.profile;
        const firstName = (user.name || "Administrator").split(/\s+/)[0];
        const percentPaid = consumers.reduce((sum, consumer) => sum + Number(consumer.paid || 0), 0);
        const billed = consumers.reduce((sum, consumer) => sum + Number(consumer.amount || 0), 0);
        const collectionRate = billed ? Math.round(percentPaid / billed * 100) : 0;

        return `<div class="page-intro"><div><h2>Welcome back, ${escapeHTML(firstName)}</h2><p>Here is a snapshot of water utility operations from the browser demo workspace.</p></div>
            <a class="btn btn-secondary no-print" href="${window.WaterNavigation.linkHref("pages/reports.html")}">View reports</a></div>
            <div class="demo-banner"><strong>Standalone demo data:</strong> figures on this mirror are stored in this browser only. They are illustrative local records, not live Laravel database totals.</div>
            <section class="summary-grid" aria-label="Dashboard summary">
                ${summaryCard(role === "Consumer" ? "Current Bill" : "Total Consumers", role === "Consumer" ? peso(consumers[0]?.amount || 0) : consumers.length.toLocaleString(), role === "Consumer" ? "Most recently issued bill" : "Registered demo accounts", "#176b4d", "♧")}
                ${summaryCard(role === "Consumer" ? "Water Service" : "Outstanding", role === "Consumer" ? "Active" : peso(totalOutstanding), role === "Consumer" ? "Account status" : "Current balances across sample bills", "#d4a72c", "₱")}
                ${summaryCard(role === "Consumer" ? "Payment Status" : "Pending Payments", role === "Consumer" ? "Review" : pending.length.toLocaleString(), role === "Consumer" ? "Latest payment record" : "Awaiting staff review in this demo", "#b83232", "◷")}
                ${summaryCard(role === "Consumer" ? "Water Consumption" : "Verified Payments", role === "Consumer" ? "— m³" : peso(verifiedAmount), role === "Consumer" ? "No meter reading in this demo" : `${verified.length} verified sample transactions`, "#176b4d", "↗")}
            </section>
            <section class="surface" aria-label="Water service follow-up" style="margin-bottom:20px">
                <div class="section-head"><div><h2>Water service follow-up</h2><p>Demo indicators based on the saved local account records.</p></div><a class="btn btn-secondary btn-small" href="${window.WaterNavigation.linkHref("pages/water-accounts.html")}">Review accounts</a></div>
                <div class="surface-body" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:11px">
                    ${[["Active accounts", consumers.filter((consumer) => consumer.status === "Active").length], ["Suspended / closed", consumers.filter((consumer) => ["Suspended", "Closed"].includes(consumer.status)).length], ["Overdue bills", overdue.length], ["Open requests", openServiceRequests]].map(([label, value]) => `<div style="padding:12px;border-radius:9px;background:#f6f4ec"><span class="fine-print">${label}</span><strong style="display:block;margin-top:5px;font-size:19px">${value}</strong></div>`).join("")}
                    <div class="meter"><span>Collection rate</span><strong>${collectionRate}%</strong><div class="meter-track"><div class="meter-fill" style="width:${collectionRate}%"></div></div></div>
                </div>
            </section>
            <div class="content-grid two">
                <section class="surface"><div class="section-head"><div><h2>Billing overview</h2><p>Current sample bill totals by consumer classification.</p></div></div>${classificationChart(consumers)}</section>
                <section class="surface"><div class="section-head"><div><h2>Recent payment activity</h2><p>Most recent sample transactions.</p></div><a class="table-primary" href="${window.WaterNavigation.linkHref("pages/payments.html")}">View all →</a></div>
                    <div class="surface-body"><div class="activity-list">${recentPayments.length ? recentPayments.map((payment) => {
                        const consumer = consumers.find((item) => item.id === payment.consumerId);
                        return `<div class="activity-item"><div><strong>${escapeHTML(payment.reference)}</strong><span>${escapeHTML(consumer?.name || "Consumer record unavailable")} · ${escapeHTML(payment.method)}</span></div><div style="text-align:right">${badge(window.WaterUI.paymentStatusLabel(payment.status))}<span>${peso(payment.amount)} · ${date(payment.createdAt)}</span></div></div>`;
                    }).join("") : window.WaterUI.emptyState("No payment records", "Payments will appear here.")}</div></div>
                </section>
                <section class="surface"><div class="section-head"><div><h2>Recent Notifications</h2><p>System activity and billing alerts.</p></div><a class="table-primary" href="${window.WaterNavigation.linkHref("pages/notifications.html")}">View all →</a></div>
                    <div class="surface-body"><div class="activity-list">${recentNotifications.length ? recentNotifications.map((item) => `<div class="activity-item"><div><strong>${escapeHTML(item.title)}</strong><span>${escapeHTML(item.message)}</span></div><div>${badge(item.status)}<time>${date(item.createdAt)}</time></div></div>`).join("") : window.WaterUI.emptyState("No notifications", "New alerts will appear here.")}</div></div>
                </section>
                <section class="surface"><div class="section-head"><div><h2>Operational summary</h2><p>Key figures from sample records.</p></div><a class="table-primary" href="${window.WaterNavigation.linkHref("pages/consumers.html")}">Consumers →</a></div>
                    <div class="surface-body" style="display:grid;gap:12px">
                        <div class="meter"><span>Registered consumers</span><strong>${consumers.length}</strong></div>
                        <div class="meter"><span>Approved payments</span><strong>${verified.length}</strong></div>
                        <div class="meter"><span>Pending verification</span><strong>${pending.length}</strong></div>
                        <div class="meter"><span>Overdue accounts</span><strong>${overdue.length}</strong></div>
                        <div class="meter"><span>Open service requests</span><strong>${openServiceRequests}</strong></div>
                    </div>
                </section>
            </div>`;
    }

    window.WaterDashboard = { render: renderDashboard };
}());

(function () {
    "use strict";

    const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);

    const peso = (value) => new Intl.NumberFormat("en-PH", {
        style: "currency", currency: "PHP", minimumFractionDigits: 2, maximumFractionDigits: 2
    }).format(Number(value) || 0);

    const date = (value) => {
        if (!value) return "—";
        const parsed = new Date(value);
        return Number.isNaN(parsed.getTime()) ? escapeHTML(value) : parsed.toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });
    };

    const badge = (value) => {
        const status = String(value || "Unknown");
        const normalized = status.toLowerCase();
        let tone = "neutral";
        if (["approved", "paid", "active", "resolved", "verified", "read"].some((part) => normalized.includes(part))) tone = "success";
        if (["pending", "unread", "review"].some((part) => normalized.includes(part))) tone = "warning";
        if (["rejected", "failed", "overdue", "suspended", "inactive", "closed"].some((part) => normalized.includes(part))) tone = "danger";
        if (normalized.includes("partial")) tone = "info";
        return `<span class="badge badge-${tone}">${escapeHTML(status)}</span>`;
    };

    const emptyState = (title, message) => `<div class="empty-state"><strong>${escapeHTML(title)}</strong>${escapeHTML(message)}</div>`;

    function toast(message, type) {
        let region = document.querySelector(".toast-region");
        if (!region) {
            region = document.createElement("div");
            region.className = "toast-region";
            region.setAttribute("aria-live", "polite");
            document.body.append(region);
        }
        const item = document.createElement("div");
        item.className = `toast${type === "error" ? " error" : ""}`;
        item.textContent = message;
        region.append(item);
        window.setTimeout(() => item.remove(), 4200);
    }

    function csvDownload(filename, rows) {
        if (!rows.length) {
            toast("There are no records to export.", "error");
            return;
        }
        const escapeCell = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
        const csv = rows.map((row) => row.map(escapeCell).join(",")).join("\r\n");
        const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.append(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(link.href);
    }

    const accountBalance = (consumer) => Math.max(0, Number(consumer.amount || 0) - Number(consumer.paid || 0));

    const billStatus = (consumer) => {
        if (!Number(consumer.amount)) return "No current bill";
        const balance = accountBalance(consumer);
        if (balance <= 0.005) return "Paid";
        if (consumer.dueDate && new Date(`${consumer.dueDate}T23:59:59`) < new Date()) return "Overdue";
        if (Number(consumer.paid) > 0) return "Partially Paid";
        return "Unpaid";
    };

    const paymentStatusLabel = (status) => ({
        APPROVED: "Verified", PENDING: "Pending review", REJECTED: "Rejected"
    })[status] || status || "Unknown";

    function recordAudit(action, detail) {
        const state = window.WaterStore.all();
        state.audit.unshift({ id: `A-${Date.now()}`, action, detail, createdAt: new Date().toISOString() });
        state.audit = state.audit.slice(0, 150);
        window.localStorage.setItem("sulopWaterConnectMirror.v1", JSON.stringify(state));
        window.dispatchEvent(new CustomEvent("waterdatachange", { detail: { action } }));
    }

    window.WaterUI = { escapeHTML, peso, date, badge, emptyState, toast, csvDownload, accountBalance, billStatus, paymentStatusLabel, recordAudit };
}());

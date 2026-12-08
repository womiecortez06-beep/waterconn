/* Browser-only sample data. This store is intentionally independent of Laravel. */
(function () {
    "use strict";

    const KEY = "sulopWaterConnectMirror.v1";
    const today = new Date();
    const dateOffset = (days) => {
        const date = new Date(today);
        date.setDate(date.getDate() + days);
        return date.toISOString().slice(0, 10);
    };

    const demoState = {
        version: 1,
        profile: { name: "System Administrator", email: "admin@sulopwater.gov.ph", role: "Super Admin" },
        preferences: { compactTables: false, emailNotifications: true, defaultPeriod: "This month" },
        users: [
            { id: "U-001", name: "Maria Santos", email: "maria.santos@sulopwater.gov.ph", role: "Super Admin", active: true, createdAt: dateOffset(-220) },
            { id: "U-002", name: "Jose Dela Cruz", email: "jose.delacruz@sulopwater.gov.ph", role: "Water Staff", active: true, createdAt: dateOffset(-135) },
            { id: "U-003", name: "Liza Mendoza", email: "liza.mendoza@sulopwater.gov.ph", role: "Water Staff", active: true, createdAt: dateOffset(-70) },
            { id: "U-004", name: "Ramon Flores", email: "ramon.flores@sulopwater.gov.ph", role: "Water Staff", active: false, createdAt: dateOffset(-25) }
        ],
        consumers: [
            { id: "C-1001", account: "SWC-2024-001", name: "Ana Reyes", email: "ana.reyes@example.test", phone: "0917 555 0101", barangay: "Poblacion", address: "Poblacion, Sulop, Davao del Sur", classification: "Residential", status: "Active", registration: "Approved", period: "November 2026", amount: 685, paid: 685, dueDate: dateOffset(-15), lat: null, lng: null, createdAt: dateOffset(-420) },
            { id: "C-1002", account: "SWC-2024-002", name: "Pedro Garcia", email: "pedro.garcia@example.test", phone: "0918 555 0102", barangay: "Balasinon", address: "Balasinon, Sulop, Davao del Sur", classification: "Residential", status: "Active", registration: "Approved", period: "November 2026", amount: 940, paid: 200, dueDate: dateOffset(-8), lat: null, lng: null, createdAt: dateOffset(-380) },
            { id: "C-1003", account: "SWC-2023-018", name: "Sulop Community Pharmacy", email: "office@example.test", phone: "082 555 0103", barangay: "Poblacion", address: "National Highway, Poblacion, Sulop", classification: "Commercial", status: "Active", registration: "Approved", period: "November 2026", amount: 2480, paid: 0, dueDate: dateOffset(-2), lat: null, lng: null, createdAt: dateOffset(-680) },
            { id: "C-1004", account: "SWC-2025-009", name: "Elena Bautista", email: "elena.bautista@example.test", phone: "0920 555 0104", barangay: "Kapatagan", address: "Kapatagan, Sulop, Davao del Sur", classification: "Residential", status: "Active", registration: "Approved", period: "November 2026", amount: 525, paid: 0, dueDate: dateOffset(9), lat: null, lng: null, createdAt: dateOffset(-170) },
            { id: "C-1005", account: "SWC-2024-027", name: "Sulop Central School", email: "school@example.test", phone: "082 555 0105", barangay: "Poblacion", address: "Poblacion, Sulop, Davao del Sur", classification: "Institutional", status: "Active", registration: "Approved", period: "November 2026", amount: 3160, paid: 3160, dueDate: dateOffset(-11), lat: null, lng: null, createdAt: dateOffset(-300) },
            { id: "C-1006", account: "SWC-2025-016", name: "Nestor Lim", email: "nestor.lim@example.test", phone: "0921 555 0106", barangay: "Lapla", address: "Lapla, Sulop, Davao del Sur", classification: "Residential", status: "Suspended", registration: "Approved", period: "October 2026", amount: 710, paid: 0, dueDate: dateOffset(-32), lat: null, lng: null, createdAt: dateOffset(-105) },
            { id: "C-1007", account: "SWC-2026-031", name: "Carla Villanueva", email: "carla.villanueva@example.test", phone: "0922 555 0107", barangay: "Mahayahay", address: "Mahayahay, Sulop, Davao del Sur", classification: "Residential", status: "Active", registration: "Pending", period: "No bill issued", amount: 0, paid: 0, dueDate: "", lat: null, lng: null, createdAt: dateOffset(-10) }
        ],
        payments: [
            { id: "P-8001", reference: "SWC-PAY-202611-001", consumerId: "C-1001", amount: 685, method: "Cash", status: "APPROVED", createdAt: dateOffset(-14), proofName: "" },
            { id: "P-8002", reference: "SWC-PAY-202611-002", consumerId: "C-1002", amount: 200, method: "GCash (reported)", status: "APPROVED", createdAt: dateOffset(-7), proofName: "gcash-receipt-demo.png" },
            { id: "P-8003", reference: "SWC-PAY-202611-003", consumerId: "C-1003", amount: 2480, method: "GCash (reported)", status: "PENDING", createdAt: dateOffset(-1), proofName: "payment-proof-demo.jpg" },
            { id: "P-8004", reference: "SWC-PAY-202610-021", consumerId: "C-1005", amount: 3160, method: "Cash", status: "APPROVED", createdAt: dateOffset(-40), proofName: "" },
            { id: "P-8005", reference: "SWC-PAY-202611-004", consumerId: "C-1004", amount: 525, method: "GCash (reported)", status: "REJECTED", createdAt: dateOffset(-3), proofName: "invalid-proof-demo.png" }
        ],
        notifications: [
            { id: "N-01", title: "Payment needs review", message: "A reported payment for Sulop Community Pharmacy is awaiting staff verification.", type: "Payment", status: "unread", createdAt: dateOffset(-1) },
            { id: "N-02", title: "Monthly billing cycle", message: "November billing records are ready for review.", type: "Billing", status: "unread", createdAt: dateOffset(-3) },
            { id: "N-03", title: "Account status updated", message: "A staff account was deactivated in this demo dataset.", type: "System", status: "read", createdAt: dateOffset(-8) }
        ],
        trashed: [],
        audit: [
            { id: "A-01", action: "Demo data initialized", detail: "Created a local sample workspace. No Laravel records were read or changed.", createdAt: new Date().toISOString() }
        ]
    };

    function readState() {
        const raw = window.localStorage.getItem(KEY);
        if (!raw) {
            window.localStorage.setItem(KEY, JSON.stringify(demoState));
            return JSON.parse(JSON.stringify(demoState));
        }
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.users) || !Array.isArray(parsed.consumers)) {
            throw new Error("The saved mirror data is invalid. Use Settings to reset the local demo data.");
        }
        return parsed;
    }

    let state = readState();

    function save(action, detail) {
        window.localStorage.setItem(KEY, JSON.stringify(state));
        if (action) {
            state.audit.unshift({
                id: `A-${Date.now()}`,
                action,
                detail: detail || "",
                createdAt: new Date().toISOString()
            });
            state.audit = state.audit.slice(0, 150);
            window.localStorage.setItem(KEY, JSON.stringify(state));
        }
        window.dispatchEvent(new CustomEvent("waterdatachange", { detail: { action: action || "update" } }));
    }

    function uniqueId(prefix) {
        return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    }

    const Store = {
        get(key) {
            return state[key];
        },
        all() {
            return state;
        },
        createUser(values) {
            const email = values.email.trim().toLowerCase();
            if (state.users.some((record) => record.email.toLowerCase() === email)) throw new Error("A staff account with this email already exists.");
            const user = { id: uniqueId("U"), name: values.name.trim(), email, role: values.role, active: true, createdAt: new Date().toISOString().slice(0, 10) };
            state.users.unshift(user);
            save("Staff account created", `${user.name} (${user.email})`);
            return user;
        },
        updateUser(id, values) {
            const user = state.users.find((record) => record.id === id);
            if (!user) throw new Error("That staff record could not be found.");
            const email = values.email.trim().toLowerCase();
            if (state.users.some((record) => record.id !== id && record.email.toLowerCase() === email)) throw new Error("A staff account with this email already exists.");
            Object.assign(user, { name: values.name.trim(), email, role: values.role });
            save("Staff account updated", user.name);
        },
        toggleUser(id) {
            const user = state.users.find((record) => record.id === id);
            if (!user) throw new Error("That staff record could not be found.");
            user.active = !user.active;
            save(user.active ? "Staff account activated" : "Staff account deactivated", user.name);
        },
        createConsumer(values) {
            const account = values.account.trim().toLowerCase();
            if (state.consumers.some((record) => record.account.toLowerCase() === account)) throw new Error("That water account number is already in use.");
            const consumer = {
                id: uniqueId("C"), account: values.account.trim(), name: values.name.trim(), email: values.email.trim(),
                phone: values.phone.trim(), barangay: values.barangay.trim(), address: values.address.trim(),
                classification: values.classification, status: values.status, registration: "Approved",
                period: values.period.trim() || "No bill issued", amount: Number(values.amount) || 0,
                paid: Number(values.paid) || 0, dueDate: values.dueDate || "", lat: values.lat === "" ? null : Number(values.lat),
                lng: values.lng === "" ? null : Number(values.lng), createdAt: new Date().toISOString().slice(0, 10)
            };
            if ((consumer.lat === null) !== (consumer.lng === null)) throw new Error("Enter both latitude and longitude, or leave both blank.");
            if (consumer.lat !== null && (consumer.lat < -90 || consumer.lat > 90 || consumer.lng < -180 || consumer.lng > 180)) throw new Error("Enter valid geographic coordinates.");
            if (consumer.paid > consumer.amount) throw new Error("Amount paid cannot exceed the current bill amount.");
            state.consumers.unshift(consumer);
            save("Consumer record created", `${consumer.account} — ${consumer.name}`);
            return consumer;
        },
        updateConsumer(id, values) {
            const consumer = state.consumers.find((record) => record.id === id);
            if (!consumer) throw new Error("That consumer record could not be found.");
            const account = values.account.trim().toLowerCase();
            if (state.consumers.some((record) => record.id !== id && record.account.toLowerCase() === account)) throw new Error("That water account number is already in use.");
            const lat = values.lat === "" ? null : Number(values.lat);
            const lng = values.lng === "" ? null : Number(values.lng);
            if ((lat === null) !== (lng === null)) throw new Error("Enter both latitude and longitude, or leave both blank.");
            if (lat !== null && (lat < -90 || lat > 90 || lng < -180 || lng > 180)) throw new Error("Enter valid geographic coordinates.");
            const amount = Number(values.amount) || 0;
            const paid = Number(values.paid) || 0;
            if (paid > amount) throw new Error("Amount paid cannot exceed the current bill amount.");
            Object.assign(consumer, {
                account: values.account.trim(), name: values.name.trim(), email: values.email.trim(),
                phone: values.phone.trim(), barangay: values.barangay.trim(), address: values.address.trim(),
                classification: values.classification, status: values.status, period: values.period.trim() || "No bill issued",
                amount, paid, dueDate: values.dueDate || "", lat, lng
            });
            save("Consumer record updated", `${consumer.account} — ${consumer.name}`);
        },
        softDelete(type, id) {
            const collection = type === "users" ? state.users : state.consumers;
            const index = collection.findIndex((record) => record.id === id);
            if (index < 0) throw new Error("The record could not be found.");
            const [record] = collection.splice(index, 1);
            state.trashed.unshift({ type, record, deletedAt: new Date().toISOString() });
            save("Record moved to Trash", `${type}: ${record.name}`);
        },
        restoreTrash(id) {
            const index = state.trashed.findIndex((item) => item.record.id === id);
            if (index < 0) throw new Error("That deleted record could not be found.");
            const [item] = state.trashed.splice(index, 1);
            const collection = item.type === "users" ? state.users : state.consumers;
            const key = item.type === "users" ? "email" : "account";
            if (collection.some((record) => record[key].toLowerCase() === item.record[key].toLowerCase())) {
                state.trashed.splice(index, 0, item);
                throw new Error(`A record with the same ${key} already exists. Resolve the duplicate before restoring.`);
            }
            collection.unshift(item.record);
            save("Record restored from Trash", `${item.type}: ${item.record.name}`);
        },
        createPayment(values) {
            const consumer = state.consumers.find((record) => record.id === values.consumerId);
            if (!consumer) throw new Error("Select an existing consumer account.");
            const balance = Math.max(0, Number(consumer.amount) - Number(consumer.paid));
            const amount = Number(values.amount);
            if (!Number.isFinite(amount) || amount <= 0 || amount > balance) throw new Error("Enter a payment amount greater than zero and no more than the outstanding balance.");
            const payment = {
                id: uniqueId("P"), reference: `DEMO-${Date.now().toString(36).toUpperCase()}`,
                consumerId: consumer.id, amount, method: values.method, status: "PENDING",
                createdAt: new Date().toISOString().slice(0, 10), proofName: values.proofName || ""
            };
            state.payments.unshift(payment);
            save("Demo payment recorded as pending", `${payment.reference} — PHP ${amount.toFixed(2)}`);
            return payment;
        },
        decidePayment(id, decision) {
            const payment = state.payments.find((record) => record.id === id);
            if (!payment || payment.status !== "PENDING") throw new Error("Only a pending demo payment can be reviewed.");
            if (!["APPROVED", "REJECTED"].includes(decision)) throw new Error("Choose a valid review decision.");
            const consumer = state.consumers.find((record) => record.id === payment.consumerId);
            if (!consumer) throw new Error("The payment's consumer account no longer exists.");
            if (decision === "APPROVED") {
                const outstanding = Math.max(0, Number(consumer.amount) - Number(consumer.paid));
                if (payment.amount > outstanding + 0.005) throw new Error("The payment exceeds the current outstanding amount and cannot be approved.");
                consumer.paid = Math.min(Number(consumer.amount), Number(consumer.paid) + payment.amount);
            }
            payment.status = decision;
            payment.reviewedAt = new Date().toISOString();
            save(decision === "APPROVED" ? "Demo payment marked verified" : "Demo payment rejected", payment.reference);
        },
        markNotification(id) {
            const notification = state.notifications.find((record) => record.id === id);
            if (!notification) throw new Error("That notification could not be found.");
            notification.status = notification.status === "read" ? "unread" : "read";
            save("Notification status updated", notification.title);
        },
        saveSettings(profile, preferences) {
            state.profile = { ...state.profile, ...profile };
            state.preferences = { ...state.preferences, ...preferences };
            save("Profile and preferences updated", state.profile.name);
        },
        resetDemoData() {
            state = JSON.parse(JSON.stringify(demoState));
            save("Demo data reset", "Restored the original local sample workspace.");
        }
    };

    window.WaterStore = Store;
    window.addEventListener("storage", (event) => {
        if (event.key === KEY && event.newValue) {
            state = JSON.parse(event.newValue);
            window.dispatchEvent(new CustomEvent("waterdatachange", { detail: { action: "cross-tab-update" } }));
        }
    });
}());

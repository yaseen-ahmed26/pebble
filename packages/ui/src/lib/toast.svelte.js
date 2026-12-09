// @ts-nocheck
let items = $state([]);
let nextId = 0;

function add(message, variant = "default", duration = 3500) {
    const id = ++nextId;
    items.push({ id, message, variant });
    if (duration > 0) {
        setTimeout(() => dismiss(id), duration);
    }
}

function dismiss(id) {
    items = items.filter((t) => t.id !== id);
}

export const toast = {
    get list() {
        return items;
    },
    show: (msg, duration) => add(msg, "default", duration),
    success: (msg, duration) => add(msg, "success", duration),
    error: (msg, duration) => add(msg, "error", duration),
    info: (msg, duration) => add(msg, "info", duration),
    dismiss
};
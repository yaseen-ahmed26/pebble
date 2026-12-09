<script>
// @ts-nocheck

    import { fly } from "svelte/transition";
    import { flip } from "svelte/animate";
    import { toast } from "./toast.svelte.js";

    const styles = {
        default: {
            box: "border-purple-500/40 bg-neutral-900/90 text-purple-100 shadow-[0_0_25px_rgba(168,85,247,0.3)]",
            icon: "notifications-outline",
            iconColor: "text-purple-400"
        },
        success: {
            box: "border-emerald-500/40 bg-neutral-900/90 text-emerald-100 shadow-[0_0_25px_rgba(16,185,129,0.25)]",
            icon: "checkmark-circle-outline",
            iconColor: "text-emerald-400"
        },
        error: {
            box: "border-red-500/50 bg-neutral-900/90 text-red-100 shadow-[0_0_25px_rgba(239,68,68,0.3)]",
            icon: "alert-circle-outline",
            iconColor: "text-red-400"
        },
        info: {
            box: "border-purple-400/50 bg-neutral-900/90 text-white shadow-[0_0_25px_rgba(168,85,247,0.4)]",
            icon: "information-circle-outline",
            iconColor: "text-purple-300"
        }
    };
</script>

<div class="pointer-events-none fixed right-4 bottom-4 left-4 z-50 flex flex-col items-end gap-2.5 sm:left-auto sm:w-full sm:max-w-sm">
    {#each toast.list as item (item.id)}
        {@const theme = styles[item.variant] ?? styles.default}
        <div
            animate:flip={{ duration: 200 }}
            in:fly={{ y: 20, duration: 200 }}
            out:fly={{ x: 40, duration: 150 }}
            class="pointer-events-auto flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium backdrop-blur-md {theme.box}"
        >
            <div class="flex items-center gap-2.5">
                <ion-icon name={theme.icon} class="shrink-0 text-lg {theme.iconColor}"></ion-icon>
                <span>{item.message}</span>
            </div>

            <button
                type="button"
                aria-label="Dismiss notification"
                onclick={() => toast.dismiss(item.id)}
                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg opacity-70 transition-opacity hover:bg-white/10 hover:opacity-100"
            >
                <ion-icon name="close-outline" class="text-base"></ion-icon>
            </button>
        </div>
    {/each}
</div>
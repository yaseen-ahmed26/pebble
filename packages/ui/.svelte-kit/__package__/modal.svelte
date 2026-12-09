<script>
// @ts-nocheck

    import { fade, scale } from "svelte/transition";

    let {
        open = $bindable(false),
        title = "",
        subtitle = "",
        size = "md",
        closeOnBackdrop = true,
        children = undefined,
        footer = undefined
    } = $props();

    const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-2xl"
    };

    function close() {
        open = false;
    }

    function handleKeydown(event) {
        if (open && event.key === "Escape") {
            close();
        }
    }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
    <div
        transition:fade={{ duration: 150 }}
        onclick={() => closeOnBackdrop && close()}
        role="presentation"
        class="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/80 p-4 backdrop-blur-sm"
    >
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <div
            transition:scale={{ duration: 180, start: 0.96 }}
            onclick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            tabindex="-1"
            class="relative w-full rounded-2xl border border-purple-500/30 bg-neutral-900/90 p-6 shadow-[0_0_50px_rgba(168,85,247,0.25)] backdrop-blur-md sm:p-8 {sizes[size] ?? sizes.md}"
        >
            <div class="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent sm:inset-x-12"></div>

            <button
                type="button"
                aria-label="Close modal"
                onclick={close}
                class="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-purple-300/70 transition-all hover:border-purple-500/30 hover:bg-purple-500/15 hover:text-white"
            >
                <ion-icon name="close-outline" class="text-xl"></ion-icon>
            </button>

            {#if title}
                <h2 class="pr-8 bg-gradient-to-br from-white via-purple-100 to-purple-400 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
                    {title}
                </h2>
            {/if}

            {#if subtitle}
                <p class="mt-1.5 text-sm text-neutral-400">{subtitle}</p>
            {/if}

            {#if children}
                <div class="{title || subtitle ? 'mt-5' : ''} flex flex-col gap-4">
                    {@render children()}
                </div>
            {/if}

            {#if footer}
                <div class="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-purple-500/15 pt-4">
                    {@render footer()}
                </div>
            {/if}
        </div>
    </div>
{/if}
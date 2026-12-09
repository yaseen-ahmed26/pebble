<script>
// @ts-nocheck

    let {
        variant = "default",
        size = "md",
        icon = "",
        href = "",
        full = false,
        class: className = "",
        children,
        ...rest
    } = $props();

    const variants = {
        default:
            "border-purple-500/30 bg-neutral-900/75 text-purple-200 backdrop-blur-md hover:-translate-y-0.5 hover:border-purple-400 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]",
        primary:
            "border-purple-400/50 bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.45)] hover:-translate-y-0.5 hover:bg-purple-500 hover:shadow-[0_0_28px_rgba(168,85,247,0.8)]",
        danger:
            "border-red-500/40 bg-red-950/70 text-red-200 backdrop-blur-md hover:-translate-y-0.5 hover:border-red-400 hover:bg-red-600 hover:text-white hover:shadow-[0_0_24px_rgba(239,68,68,0.55)]",
        outline:
            "border-purple-400/60 bg-transparent text-purple-200 hover:-translate-y-0.5 hover:border-purple-300 hover:bg-purple-500/15 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]",
        ghost:
            "border-transparent bg-transparent text-purple-300 hover:border-purple-500/25 hover:bg-purple-500/15 hover:text-white"
    };

    const sizes = {
        sm: "min-h-10 px-3.5 py-2 text-sm font-medium sm:px-4",
        md: "min-h-12 px-5 py-3 text-sm font-semibold sm:text-base"
    };

    let classes = $derived(
        `inline-flex items-center justify-center gap-2 rounded-xl border transition-all duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${sizes[size] ?? sizes.md} ${variants[variant] ?? variants.default} ${full ? "w-full" : ""} ${className}`
    );
</script>

{#if href}
    <a {href} class={classes} {...rest}>
        {#if icon}<ion-icon name={icon} class="text-lg"></ion-icon>{/if}
        {@render children()}
    </a>
{:else}
    <button class={classes} {...rest}>
        {#if icon}<ion-icon name={icon} class="text-lg"></ion-icon>{/if}
        {@render children()}
    </button>
{/if}
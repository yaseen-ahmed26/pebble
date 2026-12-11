<script>
// @ts-nocheck

    let {
        variant = "default",
        size = "md",
        icon = "",
        pill = false,
        class: className = "",
        children = undefined
    } = $props();

    const variants = {
        default:
            "border-purple-500/30 bg-purple-500/10 text-purple-200",
        success:
            "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        warning:
            "border-amber-500/30 bg-amber-500/10 text-amber-300",
        danger:
            "border-red-500/30 bg-red-500/10 text-red-300",
        info:
            "border-blue-500/30 bg-blue-500/10 text-blue-300",
        neutral:
            "border-neutral-500/30 bg-neutral-500/10 text-neutral-300"
    };

    const sizes = {
        sm: "px-1.5 py-0.5 text-[10px]",
        md: "px-2 py-1 text-xs",
        lg: "px-3 py-1.5 text-sm"
    };
</script>

<span class="
    inline-flex items-center gap-1.5
    border font-medium whitespace-nowrap
    {pill ? 'rounded-full' : 'rounded-md'}
    {variants[variant] ?? variants.default}
    {sizes[size] ?? sizes.md}
    {className}
">
    {#if icon}
        <ion-icon name={icon}></ion-icon>
    {/if}

    {#if children}
        {@render children()}
    {/if}
</span>
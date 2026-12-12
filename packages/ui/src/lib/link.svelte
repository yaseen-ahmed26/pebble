<script>
// @ts-nocheck

    let {
        href = "",
        text = "",
        variant = "default",
        size = "md",
        icon = "",
        external = false,
        underline = false,
        class: className = "",
        children = undefined,
        ...rest
    } = $props();

    const variants = {
        default: "text-purple-400 hover:text-purple-300",
        muted: "text-neutral-400 hover:text-white",
        success: "text-emerald-400 hover:text-emerald-300",
        danger: "text-red-400 hover:text-red-300",
        inherit: "text-inherit"
    };

    const sizes = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
        xl: "text-xl"
    };
</script>

<a
    {href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    class="
        inline-flex max-w-full items-center gap-1.5
        underline-offset-4 transition-colors duration-200
        focus-visible:outline-purple-400
        {variants[variant] ?? variants.default}
        {sizes[size] ?? sizes.md}
        {underline ? 'underline' : 'hover:underline'}
        {className}
    "
    {...rest}
>
    {#if icon}
        <ion-icon
            name={icon}
            aria-hidden="true"
            class="shrink-0"
        ></ion-icon>
    {/if}

    <span class="min-w-0 wrap-anywhere">
        {#if children}
            {@render children()}
        {:else}
            {text}
        {/if}
    </span>

    {#if external}
        <ion-icon
            name="open-outline"
            aria-hidden="true"
            class="shrink-0 text-[0.85em]"
        ></ion-icon>
    {/if}
</a>
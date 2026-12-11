<script>
// @ts-nocheck

    let {
        text = "",
        as = "p",
        variant = "default",
        size = "md",
        weight = "normal",
        align = "left",
        italic = false,
        underline = false,
        truncate = false,
        uppercase = false,
        class: className = "",
        children = undefined,
        ...rest
    } = $props();

    const variants = {
        default: "text-neutral-200",
        muted: "text-neutral-400",
        purple: "text-purple-300",
        success: "text-emerald-400",
        warning: "text-amber-400"
    };

    const sizes = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
        xl: "text-xl sm:text-2xl",
        "2xl": "text-2xl sm:text-3xl",
        "3xl": "text-3xl sm:text-4xl"
    };

    const weights = {
        light: "font-light",
        normal: "font-normal",
        medium: "font-medium",
        semibold: "font-semibold",
        bold: "font-bold",
        extrabold: "font-extrabold"
    };

    const alignments = {
        left: "text-left",
        center: "text-center",
        right: "text-right",
        justify: "text-justify"
    };
</script>

<svelte:element
    this={as}
    class="
        min-w-0
        {variants[variant] ?? variants.default}
        {sizes[size] ?? sizes.md}
        {weights[weight] ?? weights.normal}
        {alignments[align] ?? alignments.left}
        {italic ? 'italic' : ''}
        {underline ? 'underline underline-offset-4' : ''}
        {truncate ? 'block truncate' : 'wrap-anywhere'}
        {uppercase ? 'uppercase tracking-wider' : ''}
        {className}
    "
    {...rest}
>
    {#if children}
        {@render children()}
    {:else}
        {text}
    {/if}
</svelte:element>
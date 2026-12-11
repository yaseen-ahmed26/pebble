<script>
// @ts-nocheck

    let {
        size = "xl",
        class: className = "",
        children = undefined
    } = $props();

    const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl",
        "3xl": "max-w-3xl",
        "4xl": "max-w-4xl",
        "5xl": "max-w-5xl",
        "6xl": "max-w-6xl",
        full: "max-w-full"
    };
</script>

<div class="mx-auto w-full {sizes[size] ?? sizes.xl} {className}">
    {#if children}
        {@render children()}
    {/if}
</div>
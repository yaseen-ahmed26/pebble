<script>
// @ts-nocheck

    let {
        text = "",
        size = "lg",
        align = "center",
        class: className = "",
        children = undefined
    } = $props();

    const sizes = {
        sm: "text-2xl sm:text-3xl",
        md: "text-3xl sm:text-4xl",
        lg: "text-4xl sm:text-5xl"
    };

    const alignments = {
        center: "text-center",
        left: "text-left"
    };
</script>

<h1 class="bg-gradient-to-br from-white via-purple-100 to-purple-400 bg-clip-text font-extrabold tracking-tight text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.4)] {sizes[size] ?? sizes.lg} {alignments[align] ?? alignments.center} {className}">
    {#if children}
        {@render children()}
    {:else}
        {text}
    {/if}
</h1>
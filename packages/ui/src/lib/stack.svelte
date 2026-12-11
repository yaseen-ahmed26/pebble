<script>
// @ts-nocheck

    let {
        gap = "md",
        align = "stretch",
        class: className = "",
        children = undefined
    } = $props();

    const gaps = {
        none: "gap-0",
        xs: "gap-1",
        sm: "gap-2",
        md: "gap-4",
        lg: "gap-6",
        xl: "gap-8"
    };

    const alignments = {
        start: "items-start",
        center: "items-center",
        end: "items-end",
        stretch: "items-stretch"
    };
</script>

<div class="flex flex-col {gaps[gap] ?? gaps.md} {alignments[align] ?? alignments.stretch} {className}">
    {#if children}
        {@render children()}
    {/if}
</div>
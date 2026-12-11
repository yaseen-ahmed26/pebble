<script>
// @ts-nocheck

    let {
        columns = 3,
        gap = "md",
        class: className = "",
        children = undefined
    } = $props();

    const layouts = {
        1: "grid-cols-1",
        2: "grid-cols-1 sm:grid-cols-2",
        3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
        6: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
    };

    const gaps = {
        none: "gap-0",
        xs: "gap-1",
        sm: "gap-2",
        md: "gap-4",
        lg: "gap-6",
        xl: "gap-8"
    };
</script>

<div class="
    grid w-full min-w-0
    {layouts[columns] ?? layouts[3]}
    {gaps[gap] ?? gaps.md}
    {className}
">
    {#if children}
        {@render children()}
    {/if}
</div>
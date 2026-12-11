<script>
// @ts-nocheck

    let {
        gap = "md",
        align = "center",
        justify = "start",
        wrap = true,
        reverse = false,
        stackOnMobile = true,
        full = false,
        class: className = "",
        children = undefined,
        ...rest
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
        stretch: "items-stretch",
        baseline: "items-baseline"
    };

    const responsiveAlignments = {
        start: "items-stretch sm:items-start",
        center: "items-stretch sm:items-center",
        end: "items-stretch sm:items-end",
        stretch: "items-stretch",
        baseline: "items-stretch sm:items-baseline"
    };

    const justifications = {
        start: "justify-start",
        center: "justify-center",
        end: "justify-end",
        between: "justify-between",
        around: "justify-around",
        evenly: "justify-evenly"
    };

    let direction = $derived(
        stackOnMobile
            ? reverse
                ? "flex-col-reverse sm:flex-row-reverse"
                : "flex-col sm:flex-row"
            : reverse
                ? "flex-row-reverse"
                : "flex-row"
    );

    let alignment = $derived(
        stackOnMobile
            ? responsiveAlignments[align] ?? responsiveAlignments.center
            : alignments[align] ?? alignments.center
    );
</script>

<div
    class="
        flex min-w-0
        {direction}
        {alignment}
        {gaps[gap] ?? gaps.md}
        {justifications[justify] ?? justifications.start}
        {wrap ? 'flex-wrap' : 'flex-nowrap'}
        {full ? 'w-full' : ''}
        {className}
    "
    {...rest}
>
    {#if children}
        {@render children()}
    {/if}
</div>
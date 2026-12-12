<script>
// @ts-nocheck

    let {
        text = "",
        variant = "default",
        orientation = "horizontal",
        spacing = "md",
        align = "center",
        responsive = true,
        class: className = "",
        children = undefined,
        ...rest
    } = $props();

    const variants = {
        default: "bg-neutral-800",
        purple: "bg-purple-500/40",
        gradient: "bg-linear-to-r from-transparent via-purple-500/60 to-transparent",
        dashed: "border-t border-dashed border-neutral-700",
    };

    const verticalVariants = {
        gradient: "bg-linear-to-b from-transparent via-purple-500/60 to-transparent",
        silver: "bg-linear-to-b from-transparent via-neutral-500/60 to-transparent",
        dashed: "border-l border-dashed border-neutral-700",
        dotted: "border-l border-dotted border-neutral-700"
    };

    const spacings = {
        none: "my-0",
        xs: "my-1",
        sm: "my-2",
        md: "my-4",
        lg: "my-6",
        xl: "my-8"
    };

    const verticalSpacings = {
        none: "mx-0",
        xs: "mx-1",
        sm: "mx-2",
        md: "mx-4",
        lg: "mx-6",
        xl: "mx-8"
    };

    let vertical = $derived(orientation === "vertical");
    let hasContent = $derived(Boolean(text || children));

    let line = $derived(variants[variant] ?? variants.default);

    let verticalLine = $derived(
        verticalVariants[variant] ?? line
    );
</script>

{#if vertical}
    <div
        role="separator"
        aria-orientation="vertical"
        class="
            w-px min-h-6 shrink-0 self-stretch
            {responsive ? 'hidden sm:block' : 'block'}
            {verticalLine}
            {verticalSpacings[spacing] ?? verticalSpacings.md}
            {className}
        "
        {...rest}
    ></div>
{/if}

{#if !vertical || responsive}
    <div
        class="
            w-full min-w-0 items-center gap-3
            {vertical ? 'flex sm:hidden' : 'flex'}
            {spacings[spacing] ?? spacings.md}
            {className}
        "
        {...(!vertical ? rest : {})}
    >
        {#if hasContent}
            {#if align !== "left"}
                <div class="h-px min-w-3 flex-1 {line}"></div>
            {/if}

            <div class="min-w-0 max-w-[85%] wrap-anywhere text-center text-xs font-medium text-neutral-400">
                {#if children}
                    {@render children()}
                {:else}
                    {text}
                {/if}
            </div>

            {#if align !== "right"}
                <div class="h-px min-w-3 flex-1 {line}"></div>
            {/if}
        {:else}
            <div
                role="separator"
                aria-orientation="horizontal"
                class="h-px w-full {line}"
            ></div>
        {/if}
    </div>
{/if}
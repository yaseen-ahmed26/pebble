<script>
    import Title from "./title.svelte";

    let {
        title = "",
        description = "",
        align = "center",
        size = "lg",
        class: className = "",
        children = undefined
    } = $props();
</script>

<div class="flex flex-col gap-2 {align === 'left' ? 'text-left' : 'text-center'} {className}">
    <Title text={title} {align} {size} />

    {#if description}
        <p class="text-sm leading-relaxed text-neutral-400 sm:text-base">
            {description}
        </p>
    {/if}

    {#if children}
        {@render children()}
    {/if}
</div>